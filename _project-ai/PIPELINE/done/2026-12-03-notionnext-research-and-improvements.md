# Task: NotionNext competitive research and app improvements

```yaml
id: 2026-12-03-notionnext-research-and-improvements
type: research-and-fix
goal: Research the Notion-to-website market and industry, then ship the highest-value, lowest-risk improvements to the app on the current branch.
priority: high
inputs:
  - Public competitor and Notion API documentation (see the research deliverable)
  - Upstream repository state and open issues
  - Live code on arena/36df944e-notionnext after syncing with upstream main
deliverables:
  - _project-ai/DELIVERABLES/2026-12-03-notionnext-competitive-research.md
  - lib/db/notion/memberDataSource.js
  - lib/utils/redirects.js
  - next.config.js
  - __tests__/lib/db/notion/memberDataSource.test.js
  - __tests__/lib/utils/redirects.test.js
  - docs/user-guide/config/url-customize.md
  - .env.example
acceptance:
  - Research names the market, the competitors, the industry shifts and a prioritised recommendation list with sources.
  - The member data source no longer calls the data-source endpoint with an unsupported Notion API version.
  - Custom 301 and 302 redirects can be configured by environment variable and unsafe rules are rejected.
  - Targeted tests fail without the change and pass with it.
  - The full Jest suite passes.
limits:
  max_turns: 1
  max_retries: 1
  max_duration_minutes: 60
  max_cost_yuan: 0
blocked_format:
  reason:
  required_input:
  retry_scope:
```

## Result

```yaml
status: done
task_id: 2026-12-03-notionnext-research-and-improvements
deliverables:
  - _project-ai/DELIVERABLES/2026-12-03-notionnext-competitive-research.md
  - lib/db/notion/memberDataSource.js
  - lib/utils/redirects.js
  - next.config.js
  - __tests__/lib/db/notion/memberDataSource.test.js
  - __tests__/lib/utils/redirects.test.js
  - docs/user-guide/config/url-customize.md
  - .env.example
checks:
  - "RED: the version assertion in memberDataSource.test.js fails against the 2022-06-28 header."
  - "GREEN: npx jest __tests__/lib/utils/redirects.test.js __tests__/lib/db/notion/memberDataSource.test.js --runInBand: 8 tests pass."
  - "Full suite: 99 suites, 701 tests pass, 1 skipped."
  - "next.config.js loaded with REDIRECTS set: valid rules appended, protocol-relative destination rejected with a warning."
  - "npx prettier --check passes on the two new files; the pre-existing files were already not prettier-clean at HEAD and were left unchanged outside the edited lines."
notes:
  - "The branch was fast-forwarded to upstream main (031b4b0) before the work, because the fork was 144 commits behind."
  - "Upstream community pull requests #4641 and #4625 were merged into the fork; they remain open upstream, where this account has read access only."
residual_risk:
  - "The data-source query is pinned to 2025-09-03. Moving to 2026-12-01 requires filter_properties, otherwise only the title property is returned."
  - "Redirects are build-time configuration; static export mode ignores them."
blocked: none
```
