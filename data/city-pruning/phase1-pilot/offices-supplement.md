# offices-supplement.csv — why it exists

**Brief 231 (Marketing decision 2026-12-01).** The package's office sheet `JBP_Office_NAP_2026-11-09.csv`
(19 rows) left German Village out because its Google Business Profile was not confirmed on Nov 9. It
was confirmed afterwards (Brief 227: Global Settings + Mainline), so the office goes into the
`/locations` and `/locations/ohio` finders. The package files stay verbatim; this file is the only
place a post-package office is added.

- Same columns as the NAP sheet, plus **Office page** (the office's live URL, used as is — the link
  map's `link_to_use_now` for German Village, `/columbus-german-village`, is a 301 since Brief 227).
- Values must equal the office's Global Settings record (`scripts/add-*-office.ts`); the generator
  `scripts/city-pruning/extract-locations-data.mjs` fails the run if they differ.
- In the finder, a supplement office also takes (a) the towns its office page lists under
  "Neighborhoods We Serve" (`data/city-batches/*/<slug>/hub.json`) and (b) its own ZIP. Every other
  town and ZIP keeps the package's office.
