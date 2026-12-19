# LinkLoopX SEO

Maintained by LinkLoopX Team.

**Exchange backlinks through Claude or Codex.** Find relevant publishing opportunities, earn credits
for verified placements and spend those credits to request backlinks for your website. Track requests
and review proposed edits before anything goes live.

## Start exchanging backlinks

```bash
npx skills add AutomatorX-ai/linkloopx-seo
```

Connect your LinkLoopX account using the [Claude setup](integrations/claude.md) or
[Codex setup](integrations/codex.md). Sign in through your browser, then ask your assistant:

> Use LinkLoopX SEO to help me start exchanging backlinks for my website.

If you already have a site connected, the assistant can pick up where you left off.

| Goal | Ask your assistant |
|---|---|
| Add a site | “Check whether my site is registered and help me complete its assessment.” |
| Earn credits | “Find opportunities that fit my articles. Show me the brief, suggested edit and reward before I reserve.” |
| Request a backlink | “Draft a brief for my guide and show me the credit cost before submitting.” |
| Resume work | “Which reservations are due soon, which requests are pending and which backlinks have been verified?” |

[LinkLoopX](https://linkloopx.automatorx.ai) uses followed links. Compensated links carry
[search policy risks](https://developers.google.com/search/docs/essentials/spam-policies#link-spam),
including ignored links or penalties. Review each placement before deciding to participate.

The skill follows the server’s [site verification policy](skills/linkloopx-seo/references/marketplace.md#follow-the-selected-sites-access-policy).
When the server accepts publishing access, you can proceed to assessment without adding a DNS record,
file or meta tag. Servers that require proof still guide you through verification.

For each backlink request, the skill prepares an editable [editorial brief](skills/linkloopx-seo/references/marketplace.md#draft-an-editorial-brief-for-every-request).
Review the audience, article ideas, placement and suggested wording before approving the credit hold.
Publishers can read the brief and check how it fits their site before reserving.

## Bonus SEO tools

Audits, release comparisons, Search Console analysis and editorial reviews work without a LinkLoopX
account, API key or paid SEO service. You can use them independently of the exchange.

[Sample report](examples/report.md) · [How the checks work](skills/linkloopx-seo/references/repeat-audits.md)

| When | Ask your agent |
|---|---|
| Before a redesign | “Use LinkLoopX SEO to capture a baseline for these public URLs. Include a product, a category and a guide.” |
| After a deploy | “Compare these pages with my baseline. What broke, what changed intentionally and what can’t you verify?” |
| During monthly reporting | “Compare these two Search Console exports. Which pages lost the most clicks, and which should I investigate first?” |
| Before writing a post | “Would this topic compete with an existing page? Give me a refresh or a new brief with specific internal links.” |
| When editing a page | “Show the exact passage that fails to answer the reader’s question. Draft a better version using only supported facts.” |

### Try the offline demo

From a checkout of this repository, run the following with Node.js 20 or later. No npm install is needed.

```bash
npm run demo
```

The synthetic release example catches a new `noindex` on a composting guide, a shared title and a missing link from the homepage. A separate traffic example shows why two pages with fewer clicks need different investigations.

| Page | Impressions | CTR | Clicks lost | Check first |
|---|---:|---:|---:|---|
| /compost | 1,800 → 1,800 | 5% → 2% | 54 | Query mix and how the result appeared |
| /bins | 1,000 → 600 | 4% → 4% | 16 | Demand, visibility and changes in ranking queries |

These are synthetic examples. The export comparison cannot establish what caused a traffic decline.

### Run the helpers directly

```bash
node skills/linkloopx-seo/scripts/page-audit.mjs https://example.com/ --json
node skills/linkloopx-seo/scripts/site-audit.mjs --offline examples/before.json --json > baseline.json
node skills/linkloopx-seo/scripts/site-audit.mjs --offline examples/after.json --compare baseline.json
node skills/linkloopx-seo/scripts/search-console.mjs examples/earlier.csv examples/later.csv
```

- **Release checks** inspect up to 30 explicit public URLs or offline HTML captures. Use the same URLs again to compare titles, headings, canonicals, indexing directives, duplicates and internal links. A page that fails to load cannot clear an old content issue.
- **Search Console** compares two English Pages or Queries CSV exports locally. Only matched rows contribute to the reported click change. [Prepare your exports](skills/linkloopx-seo/references/search-performance.md).
- **Editorial reviews** use your agent and the [editorial guide](skills/linkloopx-seo/references/editorial.md). The agent can propose revisions, content briefs and internal links with source passages.

The helpers read source HTML. JavaScript, search indexing, traffic and field performance require separate evidence. Keep private exports and baselines outside public repositories. The local scripts contain no usage tracking. Your agent and installer have their own data policies.

## Contribute

Found a misleading result? Share a small synthetic HTML or CSV example with what you expected and what happened. Remove identifiers, tokens and private data. See [security reporting](SECURITY.md).

Run `npm test` for the offline suite. With the platform checked out alongside this repository, run `node scripts/sync-contract.mjs` to compare MCP tool names, scopes and titles. Regenerate the table with `node scripts/sync-contract.mjs "../LinkLoopX Platform" --write`. Use live tool schemas for inputs.

[MIT license](LICENSE)
