// Update the vendored skills (git submodules under vendor/) to upstream latest.
//
//   node scripts/update-vendor.mjs                     update every submodule
//   node scripts/update-vendor.mjs vendor/vtex-skills  update only these
//   node scripts/update-vendor.mjs --dry-run           fetch and show what would change
//   node scripts/update-vendor.mjs --init              init/clone missing submodules
//   (npm run skills:update -- <args>)
//
// For vendor/vtex-skills it also lists the upstream changes to the skills we
// keep edited at the root ("Edited here" in the README): those are not picked
// up automatically, so diff them by hand and port what makes sense.
// The new submodule commits still have to be committed in this repo.
import path from "node:path";
import {
  REPO_ROOT, ok, warn, err, info, exists, git,
  readmeEditedSkills, readmeAllSkillNames, submodulePaths,
} from "./lib.mjs";

const args = process.argv.slice(2);
const dry = args.includes("--dry-run");
if (args.includes("--init")) {
  git(["submodule", "update", "--init", "--recursive"], { stdio: "inherit" });
  process.exit(0);
}
const wanted = args.filter((a) => !a.startsWith("--")).map((a) => a.replace(/[\\/]+$/, "").replace(/\\/g, "/"));
const paths = wanted.length ? wanted : submodulePaths();

function remoteTip(p) {
  const cwd = path.join(REPO_ROOT, p);
  const tryRev = (ref) => { try { return git(["rev-parse", ref], { cwd }); } catch { return ""; } };
  let branch = "";
  try { branch = git(["config", "-f", ".gitmodules", `submodule.${p}.branch`]); } catch {}
  if (branch) return tryRev(`origin/${branch}`);
  return tryRev("origin/HEAD") || tryRev("origin/main") || tryRev("origin/master");
}

let changed = 0;
for (const p of paths) {
  console.log(`== ${p}`);
  const cwd = path.join(REPO_ROOT, p);
  if (!exists(path.join(cwd, ".git"))) { err("not initialized; run with --init"); continue; }
  const old = git(["rev-parse", "HEAD"], { cwd });
  try { git(["fetch", "-q", "origin"], { cwd }); } catch { err("fetch failed"); continue; }
  try { git(["remote", "set-head", "origin", "-a"], { cwd }); } catch {}
  const tip = remoteTip(p);
  if (!tip) { err("could not find the upstream branch"); continue; }
  if (tip === old) { ok(`up to date (${old.slice(0, 7)})`); continue; }

  changed++;
  info(`${old.slice(0, 7)} -> ${tip.slice(0, 7)}`);
  const log = git(["log", "--oneline", "--no-merges", `${old}..${tip}`], { cwd }).split("\n").filter(Boolean);
  for (const l of log.slice(0, 30)) console.log(`  ${l}`);
  if (log.length > 30) info(`  ... ${log.length - 30} more`);

  if (p === "vendor/vtex-skills") {
    console.log("  Edited-here skills changed upstream (port by hand):");
    let any = false;
    for (const s of readmeEditedSkills()) {
      const n = git(["log", "--oneline", `${old}..${tip}`, "--", `skills/${s}`, `tracks/*/skills/${s}`], { cwd })
        .split("\n").filter(Boolean).length;
      if (n) { any = true; warn(`  ${s}: ${n} commit(s). git diff --no-index ${p}/skills/${s} ${s}`); }
    }
    if (!any) ok("  none");
    const added = git(["diff", "--name-only", "--diff-filter=A", `${old}..${tip}`, "--", "skills/*/SKILL.md"], { cwd })
      .split("\n").filter(Boolean).map((f) => f.split("/")[1])
      .filter((s) => !readmeAllSkillNames().has(s));
    if (added.length) warn(`  new upstream skills, not in the README yet (add to a table): ${added.join(", ")}`);
  }

  if (!dry) {
    git(["submodule", "update", "--remote", "--", p]);
    ok(`updated to ${tip.slice(0, 7)}`);
  }
}

console.log();
if (dry) info("(dry run, nothing updated)");
else if (changed) console.log("Next: npm run skills:check, then commit the submodule bump(s): git add vendor && git commit");
