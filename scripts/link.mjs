// Link every skill in the README's main table into ~/.claude/skills
// (or $CLAUDE_SKILLS_DIR). Symlinks on macOS/Linux, junctions on Windows.
// Safe to re-run.
//
//   node scripts/link.mjs            create/fix links      (npm run skills:link)
//   node scripts/link.mjs --dry-run  show what would change
//
// A link pointing somewhere else is repointed. A real folder or file with the
// skill's name is never touched: it is reported and skipped.
import fs from "node:fs";
import path from "node:path";
import {
  REPO_ROOT, SKILLS_DIR, ok, warn, err, info,
  exists, linkTarget, linkDir, unlink, samePath, readmeLinkedSkills,
} from "./lib.mjs";

const dry = process.argv.includes("--dry-run");
if (!exists(SKILLS_DIR) && !dry) fs.mkdirSync(SKILLS_DIR, { recursive: true });
info(`Skills folder: ${SKILLS_DIR}`);

let created = 0, fixed = 0, same = 0, skipped = 0;
for (const { name, rel } of readmeLinkedSkills()) {
  const target = path.join(REPO_ROOT, rel);
  const dest = path.join(SKILLS_DIR, name);
  if (!exists(path.join(target, "SKILL.md"))) {
    err(`${name}: ${rel}/SKILL.md not found (submodule not initialized? npm run skills:update -- --init)`);
    skipped++;
    continue;
  }
  const current = linkTarget(dest);
  if (current !== null) {
    if (samePath(current, target)) { same++; continue; }
    warn(`${name}: repoint ${current} -> ${rel}`);
    if (!dry) { unlink(dest); linkDir(target, dest); }
    fixed++;
  } else if (fs.existsSync(dest)) {
    err(`${name}: ${dest} is a real folder/file, not a link; left untouched`);
    skipped++;
  } else {
    ok(`${name}: link -> ${rel}`);
    if (!dry) linkDir(target, dest);
    created++;
  }
}

if (dry) info("(dry run, nothing changed)");
console.log(`created ${created}, repointed ${fixed}, already ok ${same}, skipped ${skipped}`);
process.exitCode = skipped ? 1 : 0;
