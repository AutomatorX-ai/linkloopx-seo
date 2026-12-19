# Explain a change in organic clicks

Use two separate exports from the same Search Console property. Compare equal periods with the same search type,
country, device and filters. Prefer complete days and comparable weekdays. Ask about seasonal events or a migration
when they change the interpretation. Dates and filters are usually absent from these CSV files.

Run locally against unzipped English Pages.csv or Queries.csv files, earlier first.

```sh
node scripts/search-console.mjs old/Pages.csv new/Pages.csv
node scripts/search-console.mjs old/Queries.csv new/Queries.csv --json
```

Keep exports private. Never paste raw search queries into public reports. Use one dimension per comparison.
The helper accepts comma-delimited UTF-8 with headers Top pages or Top queries, Clicks, Impressions and optional
Position. It computes CTR from counts. For other formats map the columns explicitly before running it.
Rows missing in one period are unknown. Totals apply to matched rows, not the property. Compare property totals
separately. Do not assign a query to a page by joining independent aggregate exports.

## Interpret the largest absolute losses and gains

| Pattern | Next investigation |
|---|---|
| Impressions fell, CTR steady | Compare demand, indexed URLs, page changes and relevant query positions |
| Impressions steady, CTR fell | Check query and device mix, result appearance and whether the title delivers on search intent |
| Both fell | Segment by template, country and device. Check site changes and seasonality before proposing a rewrite |
| One URL dropped, a related one rose | Examine the same filtered queries on both URLs before diagnosing overlap |
| High impressions and improving position | Identify what worked and test a similar improvement on a closely related page |

The JSON components describe arithmetic. The impression component holds earlier CTR constant while impressions
change. The remainder measures CTR change at the later impression count. Neither establishes a cause. Average
position is an aggregate. Never interpret it as an individual keyword's exact rank.

End with a testable recommendation. Name the URL, observed metric changes, a competing explanation, the one
additional export or page check that would distinguish them, and the measurement window for a follow-up.
For a monthly review record what changed since the previous report and whether prior recommendations held up.

Further guidance from [Google Search Central](https://developers.google.com/search/docs/monitor-debug/debugging-search-traffic-drops).
