---
name: vtex-environment-audit
description: "Apply when auditing a VTEX IO store's environment against the repository received for it, typically on a handoff from another agency or vendor: which apps are installed beyond the VTEX Edition, which app is the store's own, whether the local repo matches the version running in production, what was published after the repo was handed over (pulled from the VTEX Registry, diffed version by version, with publication dates), and whether the live checkout files match the repo. Produces a short report in Portuguese for the team/client. Use when the user asks for a 'relatório do ambiente', 'validar o repo contra a loja', 'o que está faltando no repo', 'o que não é da VTEX', 'o que subiu depois', or sends claims about a store to validate."
---

# VTEX environment audit (repo × store × Registry)

## When this skill applies

- A store came from another agency/vendor and the repo it handed over must be checked against what runs in production
- The user sends claims about a store ("o tema está na versão X", "não tem nada customizado no checkout") to validate
- Someone needs to know what was published after a given point, by whom (if knowable) and when

Do not use this skill for:
- Downloading/recovering a single app version without a report, use `vtex-app-source-download` or `rtex-release` (`rtex app pull`)
- Performance investigations, use `vtex-io-performance-debugging`
- Fixing or republishing the app, that is a separate task after the report

Tools: `rtex` (see the `rtex` skill; it shares the `vtex` login). If `rtex` is missing, the installer is in the `vtex-tools-rs` repo (`scripts/install.sh`); `vtex ls` works for the app list only.

## Rules for the report

- **No internal names that are not part of what is analyzed.** Do not name the logged user, their email, the CLI or its commands (`rtex app pull`...), script names, or internal file names. Write "levantamento feito com ferramentas internas de validação" and describe the method in plain words ("o código de cada versão foi baixado do Registry da VTEX").
- **The report is self-contained.** Never reference something that is not in it: no patch files, no "ao lado deste arquivo", no scratchpad or local paths (`/Users/...`). Refer to the repo by its folder name. If something matters, put it inline or as an annex.
- **Keep only diffs that mean something.** Do not list dev config files (`.eslintrc`, `.prettierignore`, root `package.json`, `README`), nor `package.json`/`yarn.lock`/`tsconfig.json` under `react/` and `node/` (the VTEX build rewrites them). Do list empty or stray files only when few, and say they are empty.
- **Source of truth over build output.** Compiled output (`styles/css` from `styles/scss`, `checkout/css` from `checkout/scss`, builder files in `_registry/`) is not a finding when its source matches: compiling the source regenerates it. Only report a source-level difference.
- **Attention points are actions for the handoff**, framed as requests to the previous vendor or decisions for the team: request the repo at the latest version, request git history, track the handoff doc for new notes, checkout situation. No rollback recipes or Node version tips in the report.
- **Annex the handoff document** (`MIGRACAO.md`, `HANDOFF.md`, or similar) as published in the latest Registry version, in a code block, when it exists.
- **Leave out what any VTEX dev already knows.** The readers are VTEX developers: do not say there are no linked apps on master (link only works in dev workspaces), nor that forks miss upstream updates (obvious from the vendor). Classify the app as an own fork and stop there; no explanation or attention point that only restates the class.
- **Apps table holds only own and third-party apps.** VTEX regional apps (`vtexbr.*`, `vtexcorreios.*`, `vtexlog.*`) go inline in the paragraph with the other VTEX apps installed separately.
- **App names always carry the vendor** (`vtexcorreios.tracking`, `vtex.google-tag-manager`), never the bare name. Versions only for the apps in the table; the VTEX apps listed inline go without version.
- Portuguese, plain and short. Dates in Brasília time (UTC-3).
- Every claim the user sends gets validated against the data. If a claim is imprecise, say so (example: checkout v6 with `checkout6-custom.*` uploaded by hand is not "legacy", it is the current Smart Checkout without the `checkout-ui-custom` app).

## Method

Work in the scratchpad (or a temp dir), never inside the client repo. `rtex` writes the app list to **stderr**: use `2>&1`.

### 1. Session and installed apps

```bash
rtex whoami 2>&1                 # account + workspace (do not copy the user into the report)
rtex ls > apps.txt 2>&1          # Edition Apps / Installed Apps
rtex ls 2>&1 | sed -n '/Installed Apps/,$p' | grep -v '^vtex\.'   # quick view of what is not vtex.*
```

Classify the **Installed Apps** section (Edition Apps are the VTEX package, mention only if relevant):

| Class | How to tell |
|---|---|
| Own apps | vendor = account. Can be one (`{vendor}.store-theme`) or many (theme, backends, admin apps, checkout extensions, feeds). Find the theme by the `store` builder in its manifest, not by the name (`store-theme`, `loja-{vendor}`, `{vendor}io-theme`) |
| Own forks of public apps | vendor = account but the name shadows a VTEX or partner app (`{vendor}.sku-selector`, `{vendor}.google-tag-manager`). Classify as an own fork of the original app |
| Agency apps | vendor is an agency, ours or the previous one (`{agency}.*`) |
| VTEX regional/partner vendors | `vtexbr.*`, `vtexcorreios.*`, `vtexlog.*`: VTEX-run but not Edition and not `vtex.*` (TikTok, Correios, logistics). Listed inline with the VTEX apps, not in the table |
| Third-party vendors | partner/integration apps, often `*partnerbr` (`pagarme.*`, `appmaxpartnerbr.*`, `pagalevepartnerbr.*`, `sizebay.*`, `connectif.*`) |
| VTEX, installed separately | `vtex.*` apps a merchant installs (GTM, FBE, Search Console, wish-list, social-selling, Google Shopping) |
| VTEX, theme dependencies | `store-components`, `search-result`, `product-summary`, `store-graphql`... pulled by the theme's manifest |

Also check for apps whose absence is a finding, e.g. no `vtex.checkout-ui-custom`. When the account has several own apps, run steps 2 to 4 for each one there is a repo for, and list the ones without a repo as a finding.

### 2. Local repo state

- `manifest.json` version vs the installed version from `rtex ls`
- Is it a git repo (`git status`)? Remote? Last commit?
- Last entry in `CHANGELOG.md`
- Handoff docs (`MIGRACAO.md`, `README*`, `AGENTS.md`, `docs/`)

### 3. Registry: versions and publication dates

```bash
rtex app versions {vendor}.{app} 2>&1 | tail -15     # numbers only, no dates
python3 -I <skill>/scripts/registry_meta.py {account} {vendor}.{app} --last 12
python3 -I <skill>/scripts/registry_meta.py {account} {vendor}.{app} {version}   # raw metadata
```

What the Registry exposes per version: `_publicationDate` (UTC string like `Tue Mar  3 14:05:09 UTC 2026`), `_publisher` (in practice **empty**, so authorship is not knowable from the Registry), `_buildFeatures`, and the manifest. It does **not** expose install/promote date or who installed. Say so in the report instead of guessing. Authorship hints may come from the handoff doc or CHANGELOG text inside the published source.

`rtex api` refuses `infra.io.vtex.com`; that is why the script exists (it reads `~/.vtex/session/tokens.json`). HTTP 401 = expired token, ask the user to run `! rtex login {account}`. Tokens are per account: logging into another account does not refresh this one.

### 4. Pull and diff

```bash
rtex app pull {vendor}.{app}@{repo version}      reg-{repo version}
rtex app pull {vendor}.{app}@{installed version} reg-{installed version}
# and every version in between, to attribute changes per version
```

Layout of a pull: `src/` goes to the folder root (exactly what was sent by link/publish), builder output to `_registry/` (`manifest.json`, `service.json`, `routes.json`, `bundle.ts`, `public/` with the React bundles and `overrides.css`). `dist/` (node compiled to JS, `blocks.json`, `contentSchemas.json`, `sitemap.json`...) only with `--include-dist`; not needed for the report.

Diffs to run:

1. **Repo × same version in the Registry**: is the repo really that version?
   `diff -rq -x node_modules -x _registry {repo} reg-{version}`
2. **Consecutive published versions** from the repo's version up to the installed one, excluding `_registry`, `tsconfig.json`, `manifest.json`. Then `diff -u` on the changed source files to describe each version in one sentence. Note versions with no code change (republished to force propagation).

zsh does not word-split `set -- $pair`; use explicit loops over the patch numbers (`for a in 1 2 3; do b=$((a+1)); diff -rq ... reg-X.Y.$a reg-X.Y.$b; done`).

For generated folders (`styles/css`, `checkout/css`), compare the **source** (`styles/scss`, `checkout/scss`) instead. If the source matches, the compiled output stays out of the report, even when it is missing from the repo.

### 5. Checkout

The checkout files usually live outside the app (Portal > Layout > Checkout, or `checkout-ui-custom`). Check:

```bash
rtex ls 2>&1 | grep -i checkout-ui-custom          # app-managed customization?
curl -s https://{account}.myvtex.com/files/checkout6-custom.js  -o live.js
curl -s https://{account}.myvtex.com/files/checkout6-custom.css -o live.css
diff <(tr -d '\r' < {repo}/checkout/js/checkout6-custom.js) <(tr -d '\r' < live.js)
diff <(tr '}' '\n' < {repo}/checkout/css/checkout6-custom.css) <(tr '}' '\n' < live.css)   # minified CSS
```

Normalize CRLF before diffing (repos from Windows machines differ on every line otherwise). Summarize what the live file has that the repo lacks, and the reverse.

With `checkout-ui-custom` installed, the live `checkout6-custom.*` files are built from blocks marked `/* source: <app@version> */`. Split on those markers and compare only the `vtex.checkout-ui-custom` block with the repo: it holds the layout generated from the admin settings followed by the hand-pasted code, so the repo file shows up near its end. Blocks VTEX injects on its own (e.g. `vtex.email-checkout-conflict`, not in the account's app list) are platform code, not the store's: leave them out of the report.

The checkout generation comes from the custom files the page loads (`checkout6-custom.*` = checkout6/Smart Checkout). The `io2.vtex.com/checkout-ui/vX.Y.Z/` in the page's script URLs is the version of the VTEX front bundle (`checkout-ui`), which VTEX updates on its own: it is **not** the checkout version, so leave it out of the report.

## Report template

```markdown
# <Store>: ambiente VTEX IO × repositório local

Levantamento de <dd/mm/yyyy>, na conta `{account}`, workspace `master`, com ferramentas internas de validação.

## 1. Resumo
- **Repositório local:** `<folder>`. Está na **<version>** <is / is not a git repo ...>.
- **Produção:** roda a **`{vendor}.{app}@<version>`**.
- **Diferença:** <N published versions (<from> to <to>) missing from the repo>, publicadas em <dates>.
- **Autoria:** <what is known; the Registry does not say who published>.
- **Escopo:** <affected areas; what did not change: node/, routes, checkout, dependencies>.

## 2. Apps instalados (fora do pacote padrão da VTEX)
| App | Versão | Origem |
<table of own and third-party apps + paragraph with the VTEX apps installed separately, regional ones included, full names, no versions + sentence on the theme dependencies>

## 3. Versões publicadas depois do repo
| Versão | Publicada em (Brasília) | O que mudou | Arquivos |

## 4. Repositório local × <version> publicada
<matches or not; only relevant source-code differences>

## 5. Checkout
<vtex.checkout-ui-custom installed or not; live files × repo>

## 6. Pontos de atenção
1. **Solicitar o repo na <installed version>** ...
2. **Versionar em git / solicitar histórico** ...
3. **Documento de migração** ...
4. **Checkout** ...

## Anexos
### <handoff doc> (Registry, versão <version>)
<content in a code block>
```

Write the report in the scratchpad unless the user names a place, give its full absolute path, and offer to publish it if it is meant for others. Working files (pulls, diffs, raw JSON) stay out of the report.
