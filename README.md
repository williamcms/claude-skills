# claude-skills

Personal Claude Code skills. Some are original, others are my edited versions
of the public ones with production learnings folded in.

## Skills

| Skill                                                  | Description                                                                        |
| ------------------------------------------------------ | ---------------------------------------------------------------------------------- |
| [effort-estimation](effort-estimation)                 | Writes calibrated time/effort estimates for dev tasks and tickets                  |
| [vtex-io-admin-ui](vtex-io-admin-ui)                   | VTEX IO Admin UI (@vtex/admin-ui) design system: components, tokens, theming       |
| [vtex-io-app-contract](vtex-io-app-contract)           | VTEX IO app manifest/contract: builders, dependencies, billing, identity           |
| [vtex-io-graphql-api](vtex-io-graphql-api)             | VTEX IO GraphQL builder: schema, resolvers, `@auth`/`@cacheControl`, 2.x migration |
| [vtex-io-masterdata](vtex-io-masterdata)               | VTEX IO Master Data v2: entities, schemas, typings, CRUD patterns                  |
| [masterdata-storage-strategy](masterdata-storage-strategy) | When Master Data is the right storage, schema design, indexing, billing        |
| [vtex-io-messages-and-i18n](vtex-io-messages-and-i18n) | VTEX IO localization via the `messages` builder and `react-intl`                   |
| [vtex-io-react-apps](vtex-io-react-apps)               | VTEX IO React storefront/admin components, blocks, css-handles                     |
| [vtex-checkout-native-fraud-controls](vtex-checkout-native-fraud-controls) | VTEX native checkout anti-fraud/anti-bot controls: reCAPTCHA v2/v3, blockRecaptchaV2, orderForm locks |
| [vtex-io-performance-debugging](vtex-io-performance-debugging) | VTEX IO storefront performance debugging: official checklist, script ownership, bundle attribution |
| [vtex-io-site-editor-content-schema](vtex-io-site-editor-content-schema) | VTEX Site Editor content schemas: JSON Schema, widgets, conditional fields, admin-pages GraphQL |
| [vtex-io-events-and-workers](vtex-io-events-and-workers) | VTEX IO async processing: event handlers, orders-broadcast, idempotency, workers |
| [commit-guidelines](commit-guidelines)                 | Git commit message rules: format, approval workflow, co-author attribution         |
| [faststore-webops-cms-preview](faststore-webops-cms-preview) | Preview unpublished FastStore code (WebOps deploy) + new CMS branch content via /api/preview |
| [vtex-io-rewriter-routing](vtex-io-rewriter-routing) | vtex.rewriter routes: URL resolution, store-indexer, not-found, redirects, product-URL limits |
| [vtex-environment-audit](vtex-environment-audit) | Audit a VTEX store vs its repo: installed apps, Registry versions/dates, diffs, live checkout |
| [vtex-app-source-download](vendor/gsbenevides-claude-skills/vtex-app-source-download) † | Download a published VTEX IO app's source straight from the VTEX Registry |
| [rtex](vendor/vtex-tools-rs/skills/rtex) †                     | rtex CLI (Rust `vtex` toolbelt): session, workspaces, link, apps, settings, `rtex api` |
| [rtex-release](vendor/vtex-tools-rs/skills/rtex-release) †     | Release, publish, deploy and deprecate VTEX IO apps; read the app registry             |
| [rtex-site-editor](vendor/vtex-tools-rs/skills/rtex-site-editor) † | Site Editor content as local JSON files (`site-editor pull/push`)                  |
| [rtex-faststore-cms](vendor/vtex-tools-rs/skills/rtex-faststore-cms) † | FastStore Headless CMS entries and schemas (`content pull/push`, `cms-sync`)   |
| [rtex-media](vendor/vtex-tools-rs/skills/rtex-media) †         | Media gallery uploads and listing (`media upload/list`)                                |
| [rtex-redirects](vendor/vtex-tools-rs/skills/rtex-redirects) † | URL redirects as CSV (`redirects pull/push`)                                           |

<sub>† Vendored as a git submodule under `vendor/`, see [Install](#install): the `rtex-*` skills from [EconverseAG/vtex-tools-rs](https://github.com/EconverseAG/vtex-tools-rs), `vtex-app-source-download` from [gsbenevides2/claude-skills](https://github.com/gsbenevides2/claude-skills).</sub>

## Install

Clone the repo, then link the skill(s) you want into your Claude Code skills folder.

```bash
git clone --recurse-submodules https://github.com/williamcms/claude-skills.git
```

`--recurse-submodules` also pulls the vendored skills (marked † above). Already
cloned without it? Fetch them with `git submodule update --init --recursive`.

**Windows** (junction, no admin needed):

```
mklink /J "%USERPROFILE%\.claude\skills\<skill-name>" "C:\path\to\claude-skills\<skill-name>"
```

**macOS/Linux** (symlink):

```bash
ln -s /path/to/claude-skills/<skill-name> ~/.claude/skills/<skill-name>
```

Linking (instead of copying) keeps the skill live: pulling repo updates
applies immediately, no re-copy needed.

### Vendored skills (submodules)

Skills marked † live in another repo, pulled in as a git submodule under
`vendor/`. Link them the same way, pointing at the path inside `vendor/`:

```bash
ln -s /path/to/claude-skills/vendor/gsbenevides-claude-skills/vtex-app-source-download ~/.claude/skills/vtex-app-source-download
```

Update a vendored skill to its upstream latest:

```bash
git submodule update --remote vendor/gsbenevides-claude-skills
```
