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
| [vtex-io-service-runtime](vtex-io-service-runtime)     | VTEX IO Service entrypoint, typed context, `service.json` runtime limits           |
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
| [faststore-storefront](vendor/vtex-skills/skills/faststore-storefront) † | FastStore development: section overrides, BFF/GraphQL, SCSS, CMS sync, v3→v4 migration |
| [payment-provider-framework](vendor/vtex-skills/skills/payment-provider-framework) † | VTEX IO Payment Connector (PPF); builder-hub TypeScript 3.9.7 constraints for any IO app |
| [headless-intelligent-search](vendor/vtex-skills/skills/headless-intelligent-search) † | Intelligent Search API in headless storefronts: search, facets, autocomplete |
| [vtex-io-app-settings](vendor/vtex-skills/skills/vtex-io-app-settings) † | VTEX IO app settings: `settingsSchema`, configuration boundaries |
| [vtex-io-application-performance](vendor/vtex-skills/skills/vtex-io-application-performance) † | VTEX IO backend performance: LRU, VBase, stale-while-revalidate, parallel calls |
| [vtex-io-auth-and-policies](vendor/vtex-skills/skills/vtex-io-auth-and-policies) † | VTEX IO manifest policies, outbound access, least privilege |
| [vtex-io-auth-tokens-and-context](vendor/vtex-skills/skills/vtex-io-auth-tokens-and-context) † | Which VTEX IO token backs a request: `authToken`, store/admin user tokens |
| [vtex-io-client-integration](vendor/vtex-skills/skills/vtex-io-client-integration) † | VTEX IO clients: `@vtex/api`/`@vtex/clients`, IOClients, InstanceOptions |
| [vtex-io-data-access-patterns](vendor/vtex-skills/skills/vtex-io-data-access-patterns) † | Where a VTEX IO app stores and reads data: settings, MD, VBase, core APIs |
| [vtex-io-http-routes](vendor/vtex-skills/skills/vtex-io-http-routes) † | VTEX IO HTTP routes: handlers, middleware, validation, `service.json` routes |
| [vtex-io-observability-and-ops](vendor/vtex-skills/skills/vtex-io-observability-and-ops) † | VTEX IO metrics, structured logging, failure visibility, production readiness |
| [vtex-io-rbac](vendor/vtex-skills/skills/vtex-io-rbac) † | VTEX IO `policies.json`, resource-based policies, VRN principals |
| [vtex-io-render-runtime-and-blocks](vendor/vtex-skills/skills/vtex-io-render-runtime-and-blocks) † | React components as Store Framework blocks: `interfaces.json`, composition |
| [vtex-io-rootpath](vendor/vtex-skills/skills/vtex-io-rootpath) † | Multi-binding stores with path prefixes: `x-vtex-root-path`, `rootPath` |
| [vtex-io-security-boundaries](vendor/vtex-skills/skills/vtex-io-security-boundaries) † | VTEX IO public vs private exposure, trust boundaries, data leakage |
| [vtex-io-service-apps](vendor/vtex-skills/skills/vtex-io-service-apps) † | VTEX IO service apps: Service class, middlewares, `ctx.clients` |
| [vtex-io-service-configuration-apps](vendor/vtex-skills/skills/vtex-io-service-configuration-apps) † | VTEX IO configuration apps: `configuration` builder, `ctx.vtex.settings` |
| [vtex-io-service-paths-and-cdn](vendor/vtex-skills/skills/vtex-io-service-paths-and-cdn) † | VTEX IO public/segment/private paths and Cache-Control at the edge |
| [vtex-io-session-apps](vendor/vtex-skills/skills/vtex-io-session-apps) † | `vtex.session` transform apps: namespaces, inputs/outputs, ordering |
| [vtex-io-storefront-react](vendor/vtex-skills/skills/vtex-io-storefront-react) † | VTEX IO storefront React components: css-handles, context hooks, data fetching |
| [vtex-io-storefront-theme-app](vendor/vtex-skills/skills/vtex-io-storefront-theme-app) † | VTEX IO theme app: `store/` files, routes, templates, base theme |
| [vtex-io-storefront-theme-versioning](vendor/vtex-skills/skills/vtex-io-storefront-theme-versioning) † | Theme major-version upgrades and rollbacks without losing Site Editor content |

<sub>† Vendored as a git submodule under `vendor/`, see [Install](#install): the `rtex-*` skills from [EconverseAG/vtex-tools-rs](https://github.com/EconverseAG/vtex-tools-rs), `vtex-app-source-download` from [gsbenevides2/claude-skills](https://github.com/gsbenevides2/claude-skills), the rest from VTEX's [vtex/skills](https://github.com/vtex/skills) (unmodified).</sub>

## Install

Clone the repo, then link the skill(s) you want into your Claude Code skills folder.

```bash
git clone --recurse-submodules https://github.com/williamcms/claude-skills.git
```

`--recurse-submodules` also pulls the vendored skills (marked † above). Already
cloned without it? Fetch them with `npm run skills:update -- --init`.

### Scripts (macOS, Linux, Windows)

Plain Node (18+), no dependencies; run from the repo root. Works with
`npm run`, `yarn` or `pnpm` (e.g. `yarn skills:link`). The README is the
source of truth: the main table above is what gets linked, and the "Edited here"
rows below are the vendored skills we keep our own version of.

| Command | What it does |
| ------- | ------------ |
| `npm run skills:link` | Links every skill in the main table into `~/.claude/skills` (symlink on macOS/Linux, junction on Windows, no admin needed). Repoints stale links; never touches a real folder. `-- --dry-run` to preview. |
| `npm run skills:check` | Checks the links match the table, edited skills point to the root version, `../<skill>/SKILL.md` links resolve, every `vtex/skills` skill is listed in the README, and submodules are in place. Exits 1 on problems. |
| `npm run skills:update` | Updates the submodules to upstream latest and shows the new commits. For `vendor/vtex-skills`, also lists upstream changes to our "Edited here" skills (to port by hand) and new skills missing from the README. `-- --dry-run` to only fetch and report, `-- vendor/<name>` for one submodule, `-- --init` to clone missing ones. Commit the bump afterwards. |

Set `CLAUDE_SKILLS_DIR` to link somewhere other than `~/.claude/skills`.

### Linking by hand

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
npm run skills:update -- vendor/gsbenevides-claude-skills
```

(or plain `git submodule update --remote vendor/gsbenevides-claude-skills`).

#### VTEX skills library (`vendor/vtex-skills`)

`vendor/vtex-skills` is the whole [vtex/skills](https://github.com/vtex/skills)
repo (46 skills). The ones marked † in the table above are linked from
`vendor/vtex-skills/skills/<skill-name>`. The others are split below.

##### Usable (not linked yet)

Outside our day-to-day work. Link one from `vendor/vtex-skills/skills/` when a
project needs it, then move it to the table above.

| Skill | Repo path | Local path |
| ----- | --------- | ---------- |
| `architecture-well-architected-commerce` | [skills/architecture-well-architected-commerce](https://github.com/vtex/skills/tree/main/skills/architecture-well-architected-commerce) | `vendor/vtex-skills/skills/architecture-well-architected-commerce` |
| `headless-bff-architecture` | [skills/headless-bff-architecture](https://github.com/vtex/skills/tree/main/skills/headless-bff-architecture) | `vendor/vtex-skills/skills/headless-bff-architecture` |
| `headless-caching-strategy` | [skills/headless-caching-strategy](https://github.com/vtex/skills/tree/main/skills/headless-caching-strategy) | `vendor/vtex-skills/skills/headless-caching-strategy` |
| `headless-checkout-proxy` | [skills/headless-checkout-proxy](https://github.com/vtex/skills/tree/main/skills/headless-checkout-proxy) | `vendor/vtex-skills/skills/headless-checkout-proxy` |
| `marketplace-catalog-sync` | [skills/marketplace-catalog-sync](https://github.com/vtex/skills/tree/main/skills/marketplace-catalog-sync) | `vendor/vtex-skills/skills/marketplace-catalog-sync` |
| `marketplace-fulfillment` | [skills/marketplace-fulfillment](https://github.com/vtex/skills/tree/main/skills/marketplace-fulfillment) | `vendor/vtex-skills/skills/marketplace-fulfillment` |
| `marketplace-order-hook` | [skills/marketplace-order-hook](https://github.com/vtex/skills/tree/main/skills/marketplace-order-hook) | `vendor/vtex-skills/skills/marketplace-order-hook` |
| `marketplace-rate-limiting` | [skills/marketplace-rate-limiting](https://github.com/vtex/skills/tree/main/skills/marketplace-rate-limiting) | `vendor/vtex-skills/skills/marketplace-rate-limiting` |
| `payment-async-flow` | [skills/payment-async-flow](https://github.com/vtex/skills/tree/main/skills/payment-async-flow) | `vendor/vtex-skills/skills/payment-async-flow` |
| `payment-idempotency` | [skills/payment-idempotency](https://github.com/vtex/skills/tree/main/skills/payment-idempotency) | `vendor/vtex-skills/skills/payment-idempotency` |
| `payment-pci-security` | [skills/payment-pci-security](https://github.com/vtex/skills/tree/main/skills/payment-pci-security) | `vendor/vtex-skills/skills/payment-pci-security` |
| `payment-ppp-pos` | [skills/payment-ppp-pos](https://github.com/vtex/skills/tree/main/skills/payment-ppp-pos) | `vendor/vtex-skills/skills/payment-ppp-pos` |
| `payment-provider-protocol` | [skills/payment-provider-protocol](https://github.com/vtex/skills/tree/main/skills/payment-provider-protocol) | `vendor/vtex-skills/skills/payment-provider-protocol` |
| `sales-app-extensibility` | [skills/sales-app-extensibility](https://github.com/vtex/skills/tree/main/skills/sales-app-extensibility) | `vendor/vtex-skills/skills/sales-app-extensibility` |

##### Not usable (don't link)

- **Edited here:** the root of this repo has its own version, with production
  fixes and additions on top of VTEX's. Link the root version, never the
  vendored one (both have the same name, so only one can live in
  `~/.claude/skills`).
- **Overlaps:** covered by a skill of this repo.

| Skill | Why | Repo path | Local path |
| ----- | --- | --------- | ---------- |
| `masterdata-storage-strategy` | Edited here | [skills/masterdata-storage-strategy](https://github.com/vtex/skills/tree/main/skills/masterdata-storage-strategy) | `vendor/vtex-skills/skills/masterdata-storage-strategy` |
| `vtex-io-app-contract` | Edited here | [skills/vtex-io-app-contract](https://github.com/vtex/skills/tree/main/skills/vtex-io-app-contract) | `vendor/vtex-skills/skills/vtex-io-app-contract` |
| `vtex-io-events-and-workers` | Edited here | [skills/vtex-io-events-and-workers](https://github.com/vtex/skills/tree/main/skills/vtex-io-events-and-workers) | `vendor/vtex-skills/skills/vtex-io-events-and-workers` |
| `vtex-io-graphql-api` | Edited here | [skills/vtex-io-graphql-api](https://github.com/vtex/skills/tree/main/skills/vtex-io-graphql-api) | `vendor/vtex-skills/skills/vtex-io-graphql-api` |
| `vtex-io-masterdata` | Edited here | [skills/vtex-io-masterdata](https://github.com/vtex/skills/tree/main/skills/vtex-io-masterdata) | `vendor/vtex-skills/skills/vtex-io-masterdata` |
| `vtex-io-messages-and-i18n` | Edited here | [skills/vtex-io-messages-and-i18n](https://github.com/vtex/skills/tree/main/skills/vtex-io-messages-and-i18n) | `vendor/vtex-skills/skills/vtex-io-messages-and-i18n` |
| `vtex-io-react-apps` | Edited here | [skills/vtex-io-react-apps](https://github.com/vtex/skills/tree/main/skills/vtex-io-react-apps) | `vendor/vtex-skills/skills/vtex-io-react-apps` |
| `vtex-io-service-runtime` | Edited here | [skills/vtex-io-service-runtime](https://github.com/vtex/skills/tree/main/skills/vtex-io-service-runtime) | `vendor/vtex-skills/skills/vtex-io-service-runtime` |
| `vtex-io-masterdata-strategy` | Overlaps `masterdata-storage-strategy`, `vtex-io-masterdata` | [skills/vtex-io-masterdata-strategy](https://github.com/vtex/skills/tree/main/skills/vtex-io-masterdata-strategy) | `vendor/vtex-skills/skills/vtex-io-masterdata-strategy` |
| `vtex-io-admin-react` | Overlaps `vtex-io-admin-ui` | [skills/vtex-io-admin-react](https://github.com/vtex/skills/tree/main/skills/vtex-io-admin-react) | `vendor/vtex-skills/skills/vtex-io-admin-react` |

`npm run skills:update` lists which "Edited here" skills VTEX changed upstream;
diff those against `vendor/vtex-skills/skills/` and port what makes sense.

**Cross-skill links.** Skills link each other as `../<skill-name>/SKILL.md`,
which Claude resolves from the symlink in `~/.claude/skills`, not from the repo
layout. That is why a root skill can link a vendored one (and a vendored skill
lands on the edited root version). Only link skills that are linked in
`~/.claude/skills`; mention anything else by name.

## VTEX AI Developer Toolkit (plugin)

VTEX ships its own Claude Code plugin, **VTEX Solution Architect Agent**, from
the [vtex/ai-plugins](https://github.com/vtex/ai-plugins) marketplace (see the
[AI Developer Toolkit](https://siportal.vtex.com/ai-dev-kits) page). It is not
vendored here: the plugin bundles skills and MCP servers that only work together,
so install it through Claude Code instead of linking files.

### Install

Run inside Claude Code:

```
/plugin marketplace add vtex/ai-plugins
/plugin install vtex-solution-architect-agent@vtex-ai-plugins
```

Then restart the session (or `/reload-plugins`) and sign in to the remote MCP:

```
/mcp
```

Pick `plugin:vtex-solution-architect-agent:vtex-architect-mcp` and authenticate.
The other two MCP servers need no sign-in. More in VTEX's
[onboarding guide](https://github.com/vtex/ai-plugins/blob/main/docs/vtex-solution-architect-agent/onboarding-guide.md).

### What it adds

| Skill | Use it for |
| ----- | ---------- |
| `vtex-architect` | Architecture decisions: account topology, storefront, integrations, migration |
| `vtex-expert` | How a platform feature works or is configured: OMS, catalog, checkout, logistics, promotions, payments |
| `vtex-inspector` | Live configuration of one account: carriers, warehouses, trade policies, payment affiliations, promotions |
| `vtex-architect-scribe` | Writes technical docs (integration specs, design docs) and fact-checks them |

| MCP server | What it does | Auth |
| ---------- | ------------ | ---- |
| `vtex-account` | Read-only `GET`s on the account APIs: catalog, prices, promotions, coupons, logistics, payments, orderForm, order hook, subscriptions, account info (includes registered appTokens) | Your `vtex login` session (`~/.vtex/session/tokens.json`), per account |
| `vtex-developer` | Searches VTEX docs (Help Center, Developer Portal) and the API reference | None |
| `vtex-architect-mcp` | VTEX Atlas knowledge base (`retrieve_context`), solution review rules, skill reference docs, and per-account architecture/config (`get_architecture`, `get_account_config`) | OAuth via `/mcp` |

### Notes

- **`get_architecture` / `get_account_config` are scoped per account.** The
  sign-in only covers the accounts VTEX granted it (an agency login gets its own
  account, not its clients'), and returns nothing when VTEX has no document for
  the account. The knowledge base, review rules and reference docs work for any
  sign-in.
- **`vtex-account` is a third-party package** (`@miguel-carrera/vtex-account-mcp-server`,
  not `@vtex`) run with `npx -y`, so a new npm release is picked up without
  notice. It reads whatever your VTEX session can read.
- **Skills library ([vtex/skills](https://github.com/vtex/skills)).** The page
  also suggests VTEX's public skills library, via `npx skills add vtex/skills
  --platform claude` or, since v1.11.0, as the `vtex-ai-skills@vtex-skills`
  plugin. Don't install it either way: this repo already vendors it (see
  [VTEX skills library](#vtex-skills-library-vendorvtex-skills)) and edits eight
  of its skills. `npx skills` would install all 46 with the same names as the
  edited ones; the plugin namespaces them (`vtex-ai-skills:<skill>`) but they
  still compete for the same requests.
