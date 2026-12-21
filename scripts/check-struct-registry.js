/**
 * Copyright (c) HashiCorp, Inc.
 * SPDX-License-Identifier: MPL-2.0
 */
// usage: node scripts/check-struct-registry.js
// Fails unless struct-registry.txt registers every struct in src/ that
// owns classes, and keeps every name the last release registered.
const fs = require("fs");
const path = require("path");
const { execFileSync } = require("child_process");

const FILE = "struct-registry.txt";
const HEADER = "# cdktn struct registry v1 ";
const OWNER = /^export class (\w+)OutputReference\b/gm;
const SHOWN = 10;

function fail(message) {
  console.error(message);
  process.exit(1);
}

function sample(names) {
  return names.slice(0, SHOWN).join(", ") + (names.length > SHOWN ? ", ..." : "");
}

function parse(text, where) {
  const lines = text.split(/\r?\n/);
  if (!lines[0].startsWith(HEADER)) fail(where + ": not a cdktn struct registry");
  return {
    provider: lines[0].slice(HEADER.length),
    names: new Set(lines.slice(1).filter((l) => l !== "")),
  };
}

function walk(dir, onFile) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, onFile);
    else if (p.endsWith(".ts")) onFile(p);
  }
}

function git(args) {
  try {
    return execFileSync("git", args, { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] });
  } catch {
    return undefined;
  }
}

if (!fs.existsSync(FILE)) {
  fail(FILE + " is missing. Regenerate with \"pnpm run fetch\" on cdktn >= 0.25.3, which writes it.");
}
const registry = parse(fs.readFileSync(FILE, "utf8"), FILE);

const unregistered = new Set();
walk("src", (f) => {
  for (const m of fs.readFileSync(f, "utf8").matchAll(OWNER)) {
    if (!registry.names.has(m[1])) unregistered.add(m[1]);
  }
});
if (unregistered.size) {
  fail(
    unregistered.size + " structs own classes in src/ but are not in " + FILE + " (" +
      sample([...unregistered].sort()) + "). src/ was generated without the registry, " +
      "or on cdktn < 0.25.3. Regenerate with \"pnpm run fetch\"."
  );
}

const tag = git(["describe", "--tags", "--abbrev=0", "--match", "v*"]);
const released = tag && git(["show", tag.trim() + ":" + FILE]);
if (released) {
  const where = tag.trim() + ":" + FILE;
  const previous = parse(released, where);
  if (previous.provider !== registry.provider) {
    fail(FILE + " is for " + registry.provider + ", but " + where + " is for " + previous.provider);
  }
  const dropped = [...previous.names].filter((n) => !registry.names.has(n)).sort();
  if (dropped.length) {
    fail(
      FILE + " drops " + dropped.length + " names that " + tag.trim() + " registered (" +
        sample(dropped) + "). A dropped owner can lose its classes; restore them and regenerate."
    );
  }
}

console.log(FILE + ": " + registry.names.size + " owners" + (released ? ", none dropped since " + tag.trim() : ""));
