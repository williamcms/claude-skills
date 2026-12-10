// Check that the installed skills match the README and still work.
//
//   1. every skill in the README's main table is linked to this repo
//   2. "Edited here" skills are linked to the root version, not vendor/
//   3. no broken links in the skills folder point into this repo
//   4. every ../<skill>/SKILL.md link inside a linked skill resolves
//   5. every skill in vendor/vtex-skills is listed somewhere in the README
//   6. submodules are initialized and at the commit this repo records
//
//   node scripts/check.mjs   (npm run skills:check)   exits 1 if anything is wrong
import fs from "node:fs";
import path from "node:path";
import {
  REPO_ROOT, SKILLS_DIR, ok, warn, err, exists, linkTarget, samePath, git,
  readmeLinkedSkills, readmeEditedSkills, readmeAllSkillNames,
} from "./lib.mjs";

const isInside = (p, dir) => {
  const r = path.relative(dir, p);
  return r !== "" && !r.startsWith("..") && !path.isAbsolute(r);
};

let problems = 0;
const fail = (s) => { err(s); problems++; };
const section = (title, fn, okMsg) => {
  console.log(`== ${title}`);
  const before = problems;
  fn();
  if (problems === before) ok(okMsg);
};
const linked = readmeLinkedSkills();

section(`Links in ${SKILLS_DIR}`, () => {
  for (const { name, rel } of linked) {
    const dest = path.join(SKILLS_DIR, name);
    const t = linkTarget(dest);
    if (t === null) fail(`${name}: not linked (npm run skills:link)`);
    else if (!samePath(t, path.join(REPO_ROOT, rel))) fail(`${name}: links to ${t}, README says ${rel}`);
    else if (!exists(path.join(dest, "SKILL.md"))) fail(`${name}: link is broken`);
  }
  for (const name of readmeEditedSkills()) {
    const t = linkTarget(path.join(SKILLS_DIR, name));
    if (t && !samePath(t, path.join(REPO_ROOT, name)) && /[\\/]vendor[\\/]/.test(t))
      fail(`${name}: linked to the vendored copy; must be the edited root version`);
  }
  if (exists(SKILLS_DIR)) {
    for (const entry of fs.readdirSync(SKILLS_DIR)) {
      const p = path.join(SKILLS_DIR, entry);
      const t = linkTarget(p);
      if (t && isInside(path.resolve(SKILLS_DIR, t), REPO_ROOT) && !exists(p))
        fail(`${entry}: broken link -> ${t}`);
    }
  }
}, "links match the README");

section("Cross-skill links (../<skill>/SKILL.md)", () => {
  for (const { name, rel } of linked) {
    const f = path.join(REPO_ROOT, rel, "SKILL.md");
    if (!exists(f)) continue;
    const refs = new Set([...fs.readFileSync(f, "utf8").matchAll(/\]\(\.\.\/([a-z0-9-]+)\/SKILL\.md\)/g)].map((m) => m[1]));
    for (const ref of refs) {
      if (exists(path.join(SKILLS_DIR, ref, "SKILL.md"))) continue;
      // Vendored skills are upstream text we don't edit: their links to skills
      // we chose not to link are expected, so only warn.
      if (rel.startsWith("vendor/")) warn(`${name} (vendored) links ../${ref}/SKILL.md, not installed`);
      else fail(`${name} links ../${ref}/SKILL.md, which is not installed`);
    }
  }
}, "no broken links in this repo's own skills");

section("Skills in vendor/vtex-skills not listed in the README", () => {
  const dir = path.join(REPO_ROOT, "vendor", "vtex-skills", "skills");
  if (!exists(dir)) return;
  const known = readmeAllSkillNames();
  for (const s of fs.readdirSync(dir))
    if (exists(path.join(dir, s, "SKILL.md")) && !known.has(s)) fail(`${s}: new in vtex/skills; add it to a README table`);
}, "every vendored VTEX skill is listed");

section("Submodules", () => {
  for (const line of git(["submodule", "status"]).split("\n").filter(Boolean)) {
    const flag = line[0];
    const p = line.slice(1).split(" ")[1];
    if (flag === "-") fail(`${p}: not initialized (npm run skills:update -- --init)`);
    else if (flag === "U") fail(`${p}: merge conflict`);
    else if (flag === "+") warn(`${p}: checked out at a different commit than recorded (commit it, or \`git submodule update ${p}\` to go back)`);
  }
}, "submodules initialized");

console.log();
if (problems === 0) ok("all good");
else { err(`${problems} problem(s)`); process.exitCode = 1; }
