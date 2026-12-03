# Handover — presscafe/NotionNext fork

Last updated: 2026-12-03

## State

- Branch `arena/36df944e-notionnext` was fast-forwarded to upstream `notionnext-org/NotionNext` main (`031b4b0`) and then merged into the fork's `main` by pull request.
- The fork was 144 commits behind upstream before this session.

## What changed in this session

| Area | Change |
| --- | --- |
| Notion API | `lib/db/notion/memberDataSource.js` now queries `/v1/data_sources/:id/query` with `Notion-Version: 2025-09-03`. The previous `2022-06-28` header is not supported by that endpoint, so the request failed. The response body is logged on failure. |
| Redirects | New `lib/utils/redirects.js` parses a `REDIRECTS` environment variable (JSON array or object) into 301/302 rules, which `next.config.js` appends after the `/feed` rule. Unsafe destinations (`http://`, `//host`) and malformed entries are ignored with a warning. |
| Docs | `docs/user-guide/config/url-customize.md` documents `REDIRECTS`; `.env.example` has a commented example. |
| Tests | New `__tests__/lib/utils/redirects.test.js`; two new cases in `__tests__/lib/db/notion/memberDataSource.test.js`. |
| Research | `_project-ai/DELIVERABLES/2026-12-03-notionnext-competitive-research.md`. |
| Merged from upstream | PR #4641 (missing imports in `lib/utils/post.js`, AI summary build failure) and PR #4625 (custom Meting API endpoint). Both are still open upstream. |

## Verify

```bash
yarn install --frozen-lockfile
npx jest __tests__/lib/utils/redirects.test.js __tests__/lib/db/notion/memberDataSource.test.js --runInBand
npx jest --runInBand
```

Note: this sandbox cannot reach `registry.npmmirror.com` or `registry.yarnpkg.com`. Install with the lockfile hosts temporarily rewritten to `https://registry.npmjs.org`, then restore the lockfile before committing.

## Next

1. Notion API 2026-12-01 readiness: pass `filter_properties`, centralise the version constant, review `parent.database_id` in `lib/db/notion/CustomNotionApi.ts`.
2. Upstream bugs affecting deployments: #4606 (password-protected articles on Docker), #4620 (category URL mapping).
3. Per-page Open Graph images; Markdown export; newsletter capture.
4. Upstream `pushUrl` workflow fails on main (2 Dec); this account has read access only and did not touch it.
