# NotionNext — Competitive, Market and Industry Research

- Date: 2026-12-03
- Scope: the "Notion as CMS" website and blog builder category
- Method: public web research (sources in section 8), the upstream repository and its open issues, and the Notion API documentation. No outreach, no paid tools, no user data.

## 1. Market

The category splits into two tiers.

1. **Hosted SaaS renderers.** You paste a public Notion link and get a site. Examples: Notion Sites, Super, Potion, Feather, Blurb, Bullet, Simple.ink, Popsy, Notaku. They compete on design, SEO tooling and zero setup.
2. **Self-hosted generators.** You fork a repository, connect the Notion API and deploy to Vercel, Netlify, Cloudflare or Zeabur. NotionNext (about 11.8k stars, 127 contributors, 26 themes, MIT) is the largest; nobelium (about 3.2k stars, last updated June 2025) is the original and is now stale.

Demand comes from people who already write in Notion and want a site they own. The first-party option, Notion Sites, now absorbs the low end of the market: it is bundled with Notion plans and needs no setup. Its custom domain add-on is about $8 per site per month on annual billing or $10 monthly.

Pricing ladder, as reported by the cited pages (accessed 3 Dec 2026; third-party figures, not vendor quotes):

| Product | Entry price | Positioning |
| --- | --- | --- |
| Potion | $6 to $10 per site per month | Fast static sites, limited fonts, English only |
| Notion Sites | $8 to $10 per site per month for a custom domain | Zero setup, basic pages |
| Simple.ink | Free tier, Pro for full SEO | Non-technical teams |
| Super | $16 per month Personal, $28 Pro | Deep customisation, custom code, dark mode, 100+ languages |
| Blurb | Free tier, about £15.83 per month Pro | Blogs with newsletter and comments |
| Notaku | 20 pages free, $17 per month Basic | Docs, changelog and roadmap |
| Feather | $33 to $39 per month | SEO-first blogs, schema, RSS, email capture |

## 2. Competitors

| Product | Strengths | Gaps |
| --- | --- | --- |
| Notion Sites | No setup, first-party, stable | No custom code, no per-page meta tags, no password protection, no auto sitemap, no RSS, Google Analytics only |
| Super | Custom code and themes, per-page SEO, password protection, sitemap, dark mode, multilingual, fast (under 3 s) | Price per site, analytics extra, $5 per extra seat |
| Potion | Cheap, genuinely fast static output | 17 fonts, no dark mode, English only, no schema |
| Feather | Structured data, canonical links, RSS, related posts, author pages, subfolder hosting, email capture, comments | Expensive |
| Blurb | Free tier, themes, newsletter, comments, CTA blocks | Newer, smaller |
| Bullet | 301 and 302 redirects, membership gating, built-in analytics | Niche |
| nobelium | Simple, well known | Stale |

## 3. Industry shifts

- **Notion API 2025-09-03.** Databases became containers of data sources. `POST /v1/databases/:id/query` moved to `POST /v1/data_sources/:id/query`, and the official SDK shipped v5. Old endpoints still respond, but the direction is clear.
- **Notion API 2026-12-01 (released this week).** Query and search return only the title property unless `filter_properties` is passed. Status filters match option names only. Notion-flavored Markdown v2 is the default.
- **Implications.** A Notion-backed site must pin an API version per endpoint, be ready to pass `filter_properties` when it moves to 2026-12-01, and test against multi-data-source databases.
- **Positioning.** As Notion Sites improves, the defensible position for an open-source project is ownership, full customisation and portability, not convenience.

## 4. NotionNext position

**Strengths**

- Free and self-hosted, with full source control.
- 26 themes covering blogs, docs, portfolios, product sites, galleries and navigation pages.
- SEO basics are present: meta tags, JSON-LD, sitemap, RSS.
- Comments (Twikoo, Giscus, Gitalk, Cusdis, Utterances), search, analytics, i18n, article password lock, AI summary, PWA.
- Multi-platform deployment.

**Weaknesses**

- Setup friction: fork, Notion template, environment variables, deploy.
- Performance depends on the size of the Notion workspace; large sites have hit Vercel build limits.
- Theme code duplication (upstream issue #3086).
- Reported bugs that affect real deployments: password-protected articles in Docker (#4606) and category URL mapping (#4620).
- API-version risk. This research found the member data source querying an endpoint with a version that does not support it.

**Opportunities**

- Content portability (export to Markdown) as a differentiator against SaaS lock-in.
- Per-page Open Graph images and newsletter capture for parity with Feather and Blurb.
- Redirects for parity with Super and Bullet.
- Clear "Notion Sites cannot do this" messaging.

**Threats**

- Notion Sites bundling.
- Super's polish.
- Notion API churn breaking integrations.

## 5. Gap analysis

| Capability | Notion Sites | Super | Potion | Feather | NotionNext |
| --- | --- | --- | --- | --- | --- |
| Custom domain | Paid add-on | Yes | Yes | Yes | Yes (self-host) |
| Custom code | No | Yes | Yes | Limited | Yes (full source) |
| Per-page meta tags | No | Yes | Yes | Yes | Yes |
| Structured data | No | Yes | No | Yes | Yes |
| Sitemap and RSS | No | Yes | Sitemap | Yes | Yes |
| 301 and 302 redirects | No | Yes | Via code | Yes | Yes, added in this session |
| Password protection | No | Yes | Yes | Yes | Yes |
| Comments | No | No | No | Yes | Yes |
| Email capture | No | No | No | Yes | Not built in |
| Built-in analytics | No | Paid add-on | No | Yes | Third-party integrations |
| Multilingual | No | Yes | No | Not stated | Yes |
| Cost | $8 to $10 per site | $16 to $28 per site | $6 to $10 per site | $33 to $39 | Free |

## 6. Recommendations, prioritised

**P0, done in this session**

1. Fix the member data source API version. The query used `Notion-Version: 2022-06-28` against `/v1/data_sources/:id/query`, which only exists from 2025-09-03, so the request fails. Pinned to 2025-09-03 with tests.
2. Add configurable 301 and 302 redirects through a `REDIRECTS` environment variable, with validation, tests and documentation.

**P1, next**

3. Prepare for Notion API 2026-12-01: pass `filter_properties` for the properties the site needs, centralise the version constant, and review page creation in `CustomNotionApi.ts` (`parent.database_id` to `data_source_id`).
4. Fix the reported deployment bugs: password-protected articles on Docker (#4606) and category URL mapping (#4620).
5. Generate per-page Open Graph images with the Notion cover as fallback.

**P2, later**

6. Export content to Markdown for portability.
7. Add a newsletter or email-capture block.
8. Deduplicate theme components (#3086).
9. Publish a comparison page: NotionNext versus Notion Sites versus Super.

## 7. Implemented in this session

| Change | Files | Verification |
| --- | --- | --- |
| Member data source uses a supported API version and logs the response body on failure | `lib/db/notion/memberDataSource.js`, `__tests__/lib/db/notion/memberDataSource.test.js` | Jest, 4 tests pass |
| Custom redirects from `REDIRECTS` | `lib/utils/redirects.js`, `next.config.js`, `__tests__/lib/utils/redirects.test.js`, `docs/user-guide/config/url-customize.md`, `.env.example` | Jest, 4 tests pass; `next.config.js` loaded with sample rules and an unsafe rule rejected |

Full suite after the changes: 99 suites and 701 tests pass, 1 skipped.

## 8. Sources

- https://github.com/notionnext-org/NotionNext
- https://www.star-history.com/notionnext-org/notionnext
- https://sync2sheets.com/blog/notion-sites/
- https://super.so/blog/superso-vs-potionso
- https://feather.so/alternatives/notion-sites-alternatives
- https://medium.com/@muharremyurtsever/best-ways-to-turn-notion-into-a-blog-in-2026-super-feather-and-when-to-move-to-a-real-cms-387885206c50
- https://www.notionsender.com/blog/notion-website-examples
- https://blog.51sec.org/2023/07/use-your-notion-notes-as-blog-posts.html
- https://developers.notion.com/guides/get-started/upgrade-guide-2025-09-03
- https://developers.notion.com/reference/changes-by-version
- https://github.com/makenotion/notion-sdk-js/releases/tag/v5.0.0
- https://github.com/4ier/notion-cli/issues/39
