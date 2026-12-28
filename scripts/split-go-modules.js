
/**
 * Copyright (c) HashiCorp, Inc.
 * SPDX-License-Identifier: MPL-2.0
 */
// usage: node scripts/split-go-modules.js <dist/go>
// Moves each resource package of the single pacmak module into a top-level
// module for its group, per go-module-groups.json.
const fs = require("fs");
const path = require("path");
const { GROUP_NAME, MAPPING_FILE, loadMapping, resolve } = require("./go-module-groups.js");

// golang.org/x/mod/zip MaxZipFile: the proxy refuses larger module trees.
const MAX_MODULE_BYTES =
  Number.parseInt(process.env.SPLIT_GO_MODULES_MAX_BYTES || "", 10) || 524288000;

// jsii emits "{@link url text}" up to at least 5.9.57 and "{@link url | text}" by 5.9.67.
const DOC_LINK =
  /Represents a \{@link https:\/\/registry\.terraform\.io\/providers\/[^\s/]+\/[^\s/]+\/[^\s/]+\/docs\/[a-z-]+\/\S+ (?:\| )?([a-z0-9_]+)\}/;
const BASE_ONLY = new Set(["jsii", "internal"]);

function fail(msg) {
  console.error("split-go-modules: " + msg);
  process.exit(1);
}

function subdirs(dir) {
  return fs
    .readdirSync(dir, { withFileTypes: true })
    .filter((e) => e.isDirectory())
    .map((e) => e.name)
    .sort();
}

function walk(dir, onFile) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, onFile);
    else onFile(p);
  }
}

function treeBytes(dir) {
  let n = 0;
  walk(dir, (p) => (n += fs.statSync(p).size));
  return n;
}

function tfTypeOf(pkgDir) {
  for (const f of fs.readdirSync(pkgDir).sort()) {
    if (!f.endsWith(".go") || f.endsWith("_checks.go")) continue;
    const m = DOC_LINK.exec(fs.readFileSync(path.join(pkgDir, f), "utf8"));
    if (m) return m[1];
  }
  return undefined;
}

function parseGoMod(text, file) {
  const mod = /^module\s+(\S+)/m.exec(text);
  const go = /^go\s+(\S+)/m.exec(text);
  if (!mod || !go) fail("cannot parse module/go directives in " + file);
  const requires = [];
  const block = /^require\s*\(([\s\S]*?)^\)/m.exec(text);
  if (block) {
    for (const line of block[1].split("\n")) {
      const l = line.trim();
      if (l && !l.startsWith("//")) requires.push(l);
    }
  }
  for (const m of text.matchAll(/^require\s+([^(\s].*)$/gm)) requires.push(m[1].trim());
  return { modulePath: mod[1], goVersion: go[1], requires };
}

function main(distGo) {
  if (!distGo) fail("usage: split-go-modules.js <dist/go>");
  const repoDir = path.resolve(__dirname, "..");
  const modules = subdirs(distGo).filter((d) => fs.existsSync(path.join(distGo, d, "go.mod")));
  if (modules.length !== 1) {
    fail("expected exactly one Go module in " + distGo + ", found: " + modules.join(", "));
  }
  const base = modules[0];
  const baseDir = path.join(distGo, base);
  const goModFile = path.join(baseDir, "go.mod");
  const { modulePath, goVersion, requires } = parseGoMod(fs.readFileSync(goModFile, "utf8"), goModFile);
  const version = fs.readFileSync(path.join(baseDir, "version"), "utf8").trim();
  const major = Number(version.split(".")[0]);
  const suffix = major > 1 ? "/v" + major : "";
  const tail = "/" + base + suffix;
  if (!modulePath.endsWith(tail)) fail("module path " + modulePath + " does not end with " + tail);
  const repoPath = modulePath.slice(0, -tail.length);

  const typed = [];
  const kept = [];
  for (const pkg of subdirs(baseDir)) {
    const tf = BASE_ONLY.has(pkg) ? undefined : tfTypeOf(path.join(baseDir, pkg));
    if (tf) typed.push([pkg, tf]);
    else kept.push(pkg);
  }
  if (typed.length === 0) {
    fail("no resource packages recognised in " + baseDir + "; has the generated doc comment format changed?");
  }
  const types = [...new Set(typed.map(([, tf]) => tf))].sort();
  const mapping = loadMapping(repoDir);
  if (fs.existsSync(path.join(repoDir, MAPPING_FILE))) {
    const missing = types.filter((t) => !(t in mapping));
    if (missing.length > 0) {
      fail(missing.length + " types not in " + MAPPING_FILE + "; run fetch to record them: " + missing.join(", "));
    }
  }
  const { groups: groupOf, added, unplaced } = resolve(repoDir, types, mapping);
  if (unplaced.length > 0) fail("no group for: " + unplaced.join(", "));

  const moves = new Map();
  for (const [pkg, tf] of typed) {
    const g = groupOf[tf];
    if (!GROUP_NAME.test(g) || g === base) fail("invalid group " + JSON.stringify(g) + " for " + tf);
    moves.set(pkg, g);
  }

  const groups = [...new Set(moves.values())].sort();
  for (const g of groups) {
    if (fs.existsSync(path.join(distGo, g))) fail(path.join(distGo, g) + " already exists");
    fs.mkdirSync(path.join(distGo, g));
  }
  for (const [pkg, g] of moves) fs.renameSync(path.join(baseDir, pkg), path.join(distGo, g, pkg));

  const escaped = modulePath.replace(/[.*+?^$()|[\]\\{}]/g, "\\$&");
  const importRe = new RegExp('"' + escaped + '/([a-z0-9_]+)((?:/[^"]*)?)"', "g");
  for (const owner of [base, ...groups]) {
    walk(path.join(distGo, owner), (file) => {
      if (!file.endsWith(".go")) return;
      const text = fs.readFileSync(file, "utf8");
      const out = text.replace(importRe, (whole, pkg, rest) => {
        const g = moves.get(pkg);
        if (!g) return whole;
        if (g !== owner) {
          fail(path.relative(distGo, file) + " imports " + pkg + " from group " + g + "; only group -> base imports are supported");
        }
        return '"' + repoPath + "/" + g + suffix + "/" + pkg + rest + '"';
      });
      if (out !== text) fs.writeFileSync(file, out);
    });
  }

  const groupRequires = [modulePath + " v" + version, ...requires];
  for (const g of groups) {
    const dir = path.join(distGo, g);
    fs.writeFileSync(
      path.join(dir, "go.mod"),
      "module " + repoPath + "/" + g + suffix + "\n\ngo " + goVersion + "\n\nrequire (\n\t" + groupRequires.join("\n\t") + "\n)\n"
    );
    fs.copyFileSync(path.join(baseDir, "version"), path.join(dir, "version"));
    if (fs.existsSync(path.join(baseDir, "LICENSE"))) {
      fs.copyFileSync(path.join(baseDir, "LICENSE"), path.join(dir, "LICENSE"));
    }
  }

  const sizes = [base, ...groups].map((m) => [m, treeBytes(path.join(distGo, m))]);
  const pct = (n) => ((100 * n) / MAX_MODULE_BYTES).toFixed(1) + "%";
  console.log("Split " + modulePath + " into " + (groups.length + 1) + " modules");
  console.log("  kept in " + base + ": " + kept.join(", "));
  for (const [m, n] of [...sizes].sort((a, b) => b[1] - a[1]).slice(0, 10)) {
    console.log("  " + m + ": " + n + " bytes (" + pct(n) + " of the proxy limit)");
  }
  if (added.length > 0) {
    console.log("  no go-module-groups.json yet, " + added.length + " types placed by convention:");
    for (const l of added) console.log("    " + l);
  }
  const over = sizes.filter(([, n]) => n > MAX_MODULE_BYTES);
  if (over.length > 0) {
    fail("modules over the " + MAX_MODULE_BYTES + " byte proxy limit: " + over.map(([m, n]) => m + " (" + n + ")").join(", "));
  }
}

main(process.argv[2]);
