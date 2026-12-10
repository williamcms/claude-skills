// Shared helpers for the scripts in this folder (macOS, Linux and Windows).
// Plain Node, no dependencies.
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

export const IS_WIN = process.platform === "win32";
export const REPO_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
export const README = path.join(REPO_ROOT, "README.md");
export const SKILLS_DIR = process.env.CLAUDE_SKILLS_DIR || path.join(os.homedir(), ".claude", "skills");

const color = process.stdout.isTTY && !process.env.NO_COLOR;
const paint = (code, s) => (color ? `\x1b[${code}m${s}\x1b[0m` : s);
export const ok = (s) => console.log(`${paint(32, "✓")} ${s}`);
export const warn = (s) => console.log(`${paint(33, "!")} ${s}`);
export const err = (s) => console.log(`${paint(31, "✗")} ${s}`);
export const info = (s) => console.log(paint(2, s));

// Normalize a path for comparison: absolute, no trailing separator, no \\?\
// prefix (Windows junctions), case-insensitive on Windows.
export function samePath(a, b) {
  const norm = (p) => {
    let r = path.resolve(String(p).replace(/^\\\\\?\\/, ""));
    r = r.replace(/[\\/]+$/, "");
    return IS_WIN ? r.toLowerCase() : r;
  };
  return norm(a) === norm(b);
}

// Target of a symlink/junction, or null if `p` is not a link.
export function linkTarget(p) {
  try {
    if (!fs.lstatSync(p).isSymbolicLink()) return null;
    return fs.readlinkSync(p);
  } catch {
    return null;
  }
}

export const exists = (p) => fs.existsSync(p);

// Create a directory link: a junction on Windows (no admin or developer mode
// needed), a symlink elsewhere.
export function linkDir(target, dest) {
  fs.symlinkSync(target, dest, IS_WIN ? "junction" : "dir");
}

// Remove a link without touching what it points to.
export function unlink(dest) {
  if (IS_WIN) fs.rmdirSync(dest); // a junction is removed like an empty dir
  else fs.unlinkSync(dest);
}

export function git(args, opts = {}) {
  return execFileSync("git", args, {
    cwd: opts.cwd || REPO_ROOT,
    encoding: "utf8",
    stdio: opts.stdio || ["ignore", "pipe", "pipe"],
  }).trimEnd();
}

const readme = () => fs.readFileSync(README, "utf8").split(/\r?\n/);

// Skills to link: the main table under "## Skills". [{ name, rel }]
export function readmeLinkedSkills() {
  const out = [];
  let on = false;
  for (const line of readme()) {
    if (/^## Skills/.test(line)) { on = true; continue; }
    if (/^## /.test(line)) on = false;
    if (!on) continue;
    const m = line.match(/^\|\s*\[([^\]]+)\]\(([^)]+)\)/);
    if (m) out.push({ name: m[1], rel: m[2] });
  }
  return out;
}

// Vendored skills edited at the root of this repo ("Edited here" rows).
export function readmeEditedSkills() {
  return readme()
    .map((l) => l.match(/^\|\s*`([a-z0-9-]+)`\s*\|\s*Edited here/))
    .filter(Boolean)
    .map((m) => m[1]);
}

// Every skill name in any README table row (linked or not).
export function readmeAllSkillNames() {
  const names = new Set(readmeLinkedSkills().map((s) => s.name));
  for (const l of readme()) {
    const m = l.match(/^\|\s*`([a-z0-9-]+)`\s*\|/);
    if (m) names.add(m[1]);
  }
  return names;
}

export function submodulePaths() {
  try {
    return git(["config", "-f", ".gitmodules", "--get-regexp", "^submodule\\..*\\.path$"])
      .split("\n")
      .filter(Boolean)
      .map((l) => l.split(" ")[1]);
  } catch {
    return [];
  }
}
