
/**
 * Copyright (c) HashiCorp, Inc.
 * SPDX-License-Identifier: MPL-2.0
 */
// usage: node scripts/rewrite-go-docs.js [docs]
// Rewrites "<repo>-go/<pkg>/vN/<package>" and docgen's "<repo>-go/<pkg>/vN.<submodule>."
// to the group module per go-module-groups.json, as split-go-modules.js lays it out.
const fs = require("fs");
const path = require("path");
const { MAPPING_FILE, loadMapping, resolve } = require("./go-module-groups.js");

const GO = {"moduleName":"github.com/cdktn-io/cdktn-provider-aws-go","packageName":"aws"};
// jsii emits "{@link url text}" up to at least 5.9.57 and "{@link url | text}" by 5.9.67.
const DOC_LINK =
  /Represents a \{@link https:\/\/registry\.terraform\.io\/providers\/[^\s/]+\/[^\s/]+\/[^\s/]+\/docs\/[a-z-]+\/\S+ (?:\| )?([a-z0-9_]+)\}/;

function fail(msg) {
  console.error("rewrite-go-docs: " + msg);
  process.exit(1);
}

function main(docsDir) {
  const repoDir = path.resolve(__dirname, "..");
  const base = (GO.moduleName + "/" + GO.packageName).replace(/[.*+?^$()|[\]\\{}]/g, "\\$&");
  const pkgRe = new RegExp(base + "(/v[0-9]+)?/([a-z0-9_]+)", "g");
  const subRe = new RegExp(base + "(/v[0-9]+)?\\.([A-Za-z0-9_]+)\\.", "g");
  const importRe = new RegExp('import "' + base + '(?:/v[0-9]+)?/([a-z0-9_]+)"');

  const files = fs.readdirSync(docsDir).filter((f) => f.endsWith(".go.md")).sort();
  const pages = [];
  for (const f of files) {
    const text = fs.readFileSync(path.join(docsDir, f), "utf8");
    const imp = importRe.exec(text);
    const link = DOC_LINK.exec(text);
    if (imp && link) pages.push({ submodule: f.slice(0, -".go.md".length), pkg: imp[1], tf: link[1] });
  }
  if (pages.length === 0) fail("no resource pages recognised in " + docsDir);

  const types = [...new Set(pages.map((p) => p.tf))].sort();
  const mapping = loadMapping(repoDir);
  if (fs.existsSync(path.join(repoDir, MAPPING_FILE))) {
    const missing = types.filter((t) => !(t in mapping));
    if (missing.length > 0) {
      fail(missing.length + " types not in " + MAPPING_FILE + "; run fetch to record them: " + missing.join(", "));
    }
  }
  const { groups, unplaced } = resolve(repoDir, types, mapping);
  if (unplaced.length > 0) fail("no group for: " + unplaced.join(", "));
  const byPkg = new Map(pages.map((p) => [p.pkg, groups[p.tf]]));
  const bySubmodule = new Map(pages.map((p) => [p.submodule, groups[p.tf]]));

  const target = (g, major) => GO.moduleName + "/" + g + (major || "");
  let changed = 0;
  for (const f of files) {
    const file = path.join(docsDir, f);
    const text = fs.readFileSync(file, "utf8");
    const out = text
      .replace(pkgRe, (whole, major, pkg) => (byPkg.has(pkg) ? target(byPkg.get(pkg), major) + "/" + pkg : whole))
      .replace(subRe, (whole, major, sub) => (bySubmodule.has(sub) ? target(bySubmodule.get(sub), major) + "." + sub + "." : whole));
    if (out !== text) {
      fs.writeFileSync(file, out);
      changed++;
    }
  }
  console.log("Rewrote Go import paths in " + changed + " of " + files.length + " Go docs pages");
}

main(process.argv[2] || path.join(path.resolve(__dirname, ".."), "docs"));
