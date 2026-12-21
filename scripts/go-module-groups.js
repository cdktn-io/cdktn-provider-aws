
/**
 * Copyright (c) HashiCorp, Inc.
 * SPDX-License-Identifier: MPL-2.0
 */
// usage: node scripts/go-module-groups.js
// Refreshes go-module-groups.json from src/. Existing entries are never
// changed, since a type's group is part of its Go import path.
const fs = require("fs");
const os = require("os");
const path = require("path");
const { execFileSync } = require("child_process");

const CONFIG = {"grouping":"aws-names-data","nameSegment":1,"servicesPath":"aws/services"};
const MAPPING_FILE = "go-module-groups.json";
const GROUP_NAME = /^[a-z][a-z0-9]*$/;
const REGISTRATION = /\b(?:Name|TypeName)\s*:\s*"([a-z0-9_]+)"/g;

function walk(dir, onFile) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, onFile);
    else onFile(p);
  }
}

function loadMapping(repoDir) {
  const file = path.join(repoDir, MAPPING_FILE);
  return fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, "utf8")) : {};
}

function sourceTypes(repoDir) {
  const types = new Set();
  walk(path.join(repoDir, "src"), (f) => {
    if (!f.endsWith(".ts")) return;
    const re = /tfResourceType\s*=\s*"([a-z0-9]+_[a-z0-9_]+)"/g;
    for (const m of fs.readFileSync(f, "utf8").matchAll(re)) types.add(m[1]);
  });
  return [...types].sort();
}

// Checks out the provider source at the fetched version, limited to patterns.
function providerSource(repoDir, patterns) {
  if (process.env.GO_MODULE_GROUPS_SOURCE) return process.env.GO_MODULE_GROUPS_SOURCE;
  const versions = JSON.parse(fs.readFileSync(path.join(repoDir, "src", "version.json"), "utf8"));
  const [fqpn, version] = Object.entries(versions)[0];
  const [, namespace, name] = fqpn.split("/");
  const url = "https://github.com/" + namespace + "/terraform-provider-" + name;
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "provider-source-"));
  console.log("Reading " + url + " at v" + version);
  const git = (args) => execFileSync("git", args, { cwd: dir, stdio: ["ignore", "ignore", "inherit"] });
  git(["clone", "--quiet", "--filter=blob:none", "--no-checkout", "--depth", "1", "--branch", "v" + version, url, "."]);
  git(["sparse-checkout", "set", "--no-cone", ...patterns]);
  git(["checkout", "--quiet"]);
  return dir;
}

function registrations(root) {
  const where = new Map();
  if (!fs.existsSync(root)) return () => undefined;
  for (const pkg of fs.readdirSync(root).sort()) {
    const dir = path.join(root, pkg);
    if (!fs.statSync(dir).isDirectory()) continue;
    for (const f of fs.readdirSync(dir)) {
      if (!f.endsWith(".go") || f.endsWith("_test.go")) continue;
      for (const m of fs.readFileSync(path.join(dir, f), "utf8").matchAll(REGISTRATION)) {
        if (!where.has(m[1])) where.set(m[1], pkg);
      }
    }
  }
  return (t) => where.get(t);
}

function namesData(text) {
  const owners = [];
  const open = [];
  let depth = 0;
  let inPrefix = false;
  for (const line of text.split("\n")) {
    const s = line.trim();
    let m;
    if ((m = /^(?:sub_)?service\s+"([^"]+)"\s*\{/.exec(s))) {
      owners.push({ name: m[1] });
      open.push({ owner: owners[owners.length - 1], depth: depth + 1 });
    }
    const cur = open.length > 0 ? open[open.length - 1].owner : undefined;
    const braces = s.replace(/"(?:[^"\\]|\\.)*"/g, "");
    depth += (braces.match(/\{/g) || []).length - (braces.match(/\}/g) || []).length;
    while (open.length > 0 && depth < open[open.length - 1].depth) open.pop();
    if (/^resource_prefix\s*\{/.test(s)) {
      inPrefix = true;
      continue;
    }
    if (inPrefix) {
      if (s.startsWith("}")) inPrefix = false;
      else if ((m = /^(actual|correct)\s*=\s*"(.*)"$/.exec(s)) && cur) cur[m[1]] = m[2].replace(/\\\\/g, "\\");
      continue;
    }
    if ((m = /^split_package\s*=\s*"([^"]*)"$/.exec(s)) && cur && m[1]) cur.split = m[1];
  }
  const rules = [];
  for (const o of owners) {
    for (const key of ["actual", "correct"]) {
      if (!o[key]) continue;
      try {
        rules.push({ rx: new RegExp("^(?:" + o[key] + ")"), group: o.split || o.name, actual: key === "actual" });
      } catch (e) {
        console.warn("Skipping unparseable resource_prefix of " + o.name + ": " + o[key]);
      }
    }
  }
  // Longest prefix wins; on a tie the hand-curated "actual" beats "correct".
  return (t) => {
    let best;
    for (const r of rules) {
      const m = r.rx.exec(t);
      if (!m) continue;
      if (!best || m[0].length > best.len || (m[0].length === best.len && r.actual && !best.actual)) {
        best = { len: m[0].length, group: r.group, actual: r.actual };
      }
    }
    return best && best.group;
  };
}

function conventions(repoDir) {
  switch (CONFIG.grouping) {
    case "name-segment":
      return [(t) => t.split("_")[CONFIG.nameSegment]];
    case "aws-names-data": {
      const src = providerSource(repoDir, ["/names/data/names_data.hcl", "/internal/service/*/service_package_gen.go"]);
      return [
        namesData(fs.readFileSync(path.join(src, "names", "data", "names_data.hcl"), "utf8")),
        registrations(path.join(src, "internal", "service")),
      ];
    }
    case "services-directory": {
      const src = providerSource(repoDir, ["/" + CONFIG.servicesPath + "/*/*.go", "!*_test.go"]);
      return [registrations(path.join(src, CONFIG.servicesPath))];
    }
    default:
      throw new Error("unknown grouping " + CONFIG.grouping);
  }
}

// Groups for types; mapping entries win, the provider's conventions fill gaps.
function resolve(repoDir, types, mapping) {
  const groups = {};
  const added = [];
  const unplaced = [];
  let lookups;
  for (const t of types) {
    let g = mapping[t];
    if (g === undefined) {
      lookups = lookups || conventions(repoDir);
      for (const lookup of lookups) if ((g = lookup(t))) break;
      if (g) added.push(t + " -> " + g);
    }
    if (g && GROUP_NAME.test(g)) groups[t] = g;
    else unplaced.push(t + (g ? " (invalid group " + JSON.stringify(g) + ")" : ""));
  }
  return { groups, added, unplaced };
}

function main() {
  const repoDir = path.resolve(__dirname, "..");
  const mapping = loadMapping(repoDir);
  const { groups, added, unplaced } = resolve(repoDir, sourceTypes(repoDir), mapping);
  const removed = Object.keys(mapping).filter((t) => !(t in groups));
  if (unplaced.length > 0) {
    console.error("No " + CONFIG.grouping + " group for:\n  " + unplaced.join("\n  "));
    console.error("Add them to " + MAPPING_FILE + " by hand; entries there are kept.");
    process.exit(1);
  }
  const sorted = Object.fromEntries(Object.entries(groups).sort(([a], [b]) => (a < b ? -1 : 1)));
  fs.writeFileSync(path.join(repoDir, MAPPING_FILE), JSON.stringify(sorted, null, 2) + "\n");
  console.log(MAPPING_FILE + ": " + Object.keys(sorted).length + " types, " + added.length + " added, " + removed.length + " removed");
  for (const l of added) console.log("  + " + l);
  for (const t of removed) console.log("  - " + t);
}

module.exports = { MAPPING_FILE, GROUP_NAME, loadMapping, resolve };

if (require.main === module) main();
