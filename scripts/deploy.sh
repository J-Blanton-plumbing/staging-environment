#!/usr/bin/env bash
#
# Staging/production deploy — the body of deploy.yml's "Deploy via SSH" step.
#
# ⚠️ THIS LIVES IN A FILE BECAUSE THE INLINE `script:` INPUT HAS A SIZE
# CEILING. `appleboy/ssh-action` hands the whole script to the remote shell as
# one command string, and past roughly 42 KB the remote `/bin/bash` refuses it
# with "Argument list too long" (E2BIG) before a single line runs. Deploy run
# #102 (2026-09-21) died that way in ONE SECOND at 43,731 bytes; run #100, at
# 42,245 bytes, was the last one small enough to execute. SSH itself was fine.
# DO NOT MOVE THIS BODY BACK INLINE, and keep the inline step small.
#
# ⚠️ `script_stop: true` DOES NOT REACH THIS FILE. That option makes the action
# inject an exit-code check after every line of the INLINE script; a file run
# as `bash scripts/deploy.sh` gets no such treatment. Abort-on-failure here is
# `set -e` below and nothing else. Two consequences:
#   * NEVER remove `set -e`, and never add `|| true` to a step that must gate
#     the deploy.
#   * Keep the Brief 150 §8 shape rule anyway — condition fallbacks on ONE
#     line, no multi-line `else` reached via a failed test. Under `set -e` that
#     shape is still correct, and the inline step it came from is still
#     `script_stop: true`.
#
# `set -e` is STRICTLY SAFER than the injected check it replaces, not weaker:
# it fires on any failing command, and it does NOT fire on a failing test in a
# condition context (`if`, `while`, `&&`, `||`) — which is exactly the false
# abort that took seven consecutive deploys red in Brief 150 §8.
#
# Invoked from deploy.yml AFTER `cd /var/www/jblanton` and
# `git reset --hard origin/main`, so the working directory is the repo root and
# this file is already at the revision being deployed.

set -e
npm ci
# Zero-downtime build (2026-07-28): the old `rm -rf .next && npm run
# build` wiped the live build out from under the running `next start`,
# so EVERY deploy served completely unstyled pages (all /_next/static
# assets 404'd) for the full multi-minute build - seen as "CSS totally
# broke" after each push. It also meant a failed build left the site
# dead. Instead, build into a side directory (next.config.mjs reads
# NEXT_DIST_DIR - set inline for this one command only, NEVER exported,
# so the pm2 app started below with --update-env can't inherit it and
# look for its build in the wrong place) while the live `.next` keeps
# serving untouched. If the build fails, `set -e` aborts here and the
# old version just keeps running.
# Marketing / conversion tracking IDs (2026-08-08).
#
# These MUST be exported into the shell that runs `next build`:
# NEXT_PUBLIC_* values are inlined into the client bundle at BUILD
# time, so setting one at runtime (or restarting pm2) does nothing.
#
# They live here, in version control, rather than in the box's env
# file because that file is untracked and invisible from anywhere but
# the box - which is exactly how the site went live with EVERY one of
# these blank. GA4, Google Ads, Meta Pixel, Bing UET and WhatConverts
# were all dark on production, verified against
# https://jblantonplumbing.com on 2026-08-08, long after Brief 128
# shipped the code that expects them. Nothing warned anyone, because
# blank is a deliberate no-op in that code.
#
# Safe to commit: every value below is a PUBLIC client-side ID that
# ships inside the browser bundle and was readable in the old
# WordPress page source. Real secrets stay in GitHub Secrets.
#
# These are the same IDs the live WordPress site used, so GA4
# history, Ads conversion actions and Meta/Bing audiences reconnect
# rather than starting over.
#
# ⚠️ This workflow deploys to exactly ONE host. If a second (staging)
# target is ever added it must NOT inherit these - give it its own
# workflow with them left blank, or staging traffic lands in the
# production analytics accounts and burns numbers out of the live
# WhatConverts pool.
export NEXT_PUBLIC_GA4_ID=G-SQZLV0V58J
# Google Ads: swapped from AW-661617195 to AW-16486409650 on
# 2026-09-07 (Brief 174, Track A) at the instruction of Google's Lead
# Generation team - Tag Assistant could not detect AW-16486409650, so
# its "Schedule Service Form Submit" conversion action (manager
# account 117-076-6031) had counted zero. A REPLACEMENT, not an
# addition: exactly one Ads config call site-wide. Rolling back means
# this line plus the fallback in src/lib/analytics.ts.
export NEXT_PUBLIC_GOOGLE_ADS_ID=AW-16486409650
export NEXT_PUBLIC_META_PIXEL_ID=1674876326613103
export NEXT_PUBLIC_BING_UET_ID=97007877
export NEXT_PUBLIC_WHATCONVERTS_PROFILE_ID=102905
# ── NEXT_PUBLIC_GOOGLE_ADS_CONVERSION_THANK_YOU is DELIBERATELY ────
#    ABSENT from this block. Do not "fix" it by adding it.
#
# Brief 174 Track B (the /thank-you "Schedule Service Form Submit"
# conversion) is built and tested, and is shipping INERT on Marketing's
# instruction (2026-09-08). Unlike the four IDs above, that value has NO
# fallback in src/lib/analytics.ts: blank means ThankYouConversion.tsx
# is never rendered, no conversion code reaches the page, and no request
# is made. That is the intended state right now, not an oversight.
#
# Track A (the account swap above) IS live - the site serves
# AW-16486409650 sitewide and no longer serves AW-661617195.
#
# TO ARM THE CONVERSION LATER: add one line here and redeploy.
#   export NEXT_PUBLIC_GOOGLE_ADS_CONVERSION_THANK_YOU=AW-16486409650/svF0COfht-scELLLqrU9
# The production value is also recorded in .env.local.example.
#
# ⚠️ AND DO NOT SET IT IN THE BOX'S ENV FILE INSTEAD - not because it
# would be ignored, but because it would WORK, silently. Measured
# 2026-09-08: Next only inlines a NEXT_PUBLIC_* that has a value at
# BUILD time. With this one absent (the state today) the compiled
# server chunk keeps a live `process.env` read, so dropping the value
# into the box's .env.local and restarting ARMS a live-account
# conversion with no rebuild, no deploy, and nothing in version
# control to show for it. Once the export below exists, the value is
# inlined instead and the box's file stops mattering - so which of the
# two wins flips depending on build state. Keep it in this block,
# where it is deterministic and reviewable.
# Brief 174 (Track C): pinned rather than left to the code default in
# src/lib/schedule/tracking.ts, because whatever value is in effect is
# also the ONLY origin the scheduling modal accepts a postMessage
# from. Left unset, a stray value in the box's untracked env file
# would silently kill both the form-step analytics and the pending
# /thank-you handoff, with no error anywhere. Same value as the
# default - behaviour is unchanged, it is just no longer implicit.
export NEXT_PUBLIC_MAINLINE_ORIGIN=https://mainline.jblantonplumbing.com
# -- Brief 171 (C2): store-locator search index drift guard ----------
# `src/lib/content/locator-index.generated.ts` is a GENERATED file that
# is committed, so it goes stale the day someone registers city 387 or
# moves a city between dispatch offices — silently, on the homepage.
# This regenerates it in memory from CITY_REGISTRY and exits non-zero if
# it differs from what is committed. No DB, no network.
#
# Deliberately BEFORE the build, not chained onto `prebuild` (that slot
# is validate-sitemap.ts, and one failure must not look like the other),
# and deliberately a single command with no `if`: this step runs with
# `script_stop: true`, so a non-zero exit aborts the deploy on its own
# and a multi-line shell construct here is the shape that has broken
# this file before (Brief 151).
echo 'Checking the store-locator search index for drift (Brief 171 C2)...'
npx ts-node --project tsconfig.scripts.json -r tsconfig-paths/register scripts/check-locator-index.ts
# ⚠️ `.next/types` IS LOAD-BEARING IN THIS LINE — DO NOT TIDY IT AWAY.
#
# `.next` is the LIVE build serving traffic and this deploy never
# deletes it (that is the whole zero-downtime design above). But
# `tsconfig.json` type-checks `.next/types/**/*.ts`, and `next build`
# regenerates one type file per route into the dist dir. So the LIVE
# `.next/types` still holds a file for every route the PREVIOUS deploy
# built — including any route the repo has since DELETED. That orphan
# does `import * as entry from '../../../../src/app/<route>/page.js'`,
# the module is gone, and the next `next build` dies in "Linting and
# checking validity of types" with TS2307. The build is fine; the
# leftover is not.
#
# That is exactly what killed deploy run #101 (2026-09-18): Brief 181
# deleted `src/app/hanover-park-test/`, and run #100's
# `.next/types/app/hanover-park-test/page.ts` was still on the box. It
# failed 166s in, against a commit that builds clean anywhere else, and
# `set -e` left the old build serving — so the site never noticed.
#
# Deleting `.next/types` is safe: it is a build-time artifact for tsc
# and the editor. `next start` serves from `.next/server`,
# `.next/static` and `.next/BUILD_ID` and never reads it — verified by
# deleting it under a running server, which kept answering 200.
#
# The alternative — excluding `.next` in tsconfig.json — was rejected:
# it would drop Next's route type-checking across every route to dodge
# one stale file.
rm -rf .next-build .next-prev .next/types
NEXT_DIST_DIR=.next-build npm run build
# Apply idempotent DB schema migrations BEFORE restarting, so the
# running app never references a column that doesn't exist yet.
# This step was missing entirely: the pipeline only built + restarted,
# so every schema change had to be run by hand on the box. Brief 102's
# `offices` JSONB column was never applied to staging, so every Global
# Settings save 500'd ("column \"offices\" ... does not exist"). The
# migration is idempotent (ADD COLUMN IF NOT EXISTS / ON CONFLICT DO
# NOTHING), so running it on every deploy is a safe no-op once applied.
# Load DATABASE_URL the same way Next.js does - from the env file on the box.
for envfile in .env .env.production .env.local; do
  if [ -f "$envfile" ]; then set -a; . "./$envfile"; set +a; fi
done
# Brief 147 (Track A): tell every DB script it is running in a pipeline,
# not at somebody's terminal. All of them are dry-run by DEFAULT - the
# right default for a human, a trap here: drop the `commit` argument from
# a step below and the script logs what it WOULD do, exits 0, and this
# deploy reports success having written nothing. That silent no-op is
# indistinguishable from a clean apply from the outside, and it is how
# the Brief 146 gas-lines content port shipped an empty page.
# With JBP_PIPELINE set, scripts/lib/run-mode.ts REFUSES to guess: a step
# with no explicit `commit` or `--dry-run` exits non-zero and `set -e`
# fails the deploy here, before the build swap, with the old build still
# serving. Never remove this export to "fix" a failing step - add the
# missing flag to the step instead.
export JBP_PIPELINE=1
# Every script writes one greppable `PIPELINE VERDICT:` line here, printed
# as a block at the end of this step so APPLIED / ALREADY-APPLIED /
# NOT-APPLIED is readable at a glance instead of buried in the log.
export JBP_DEPLOY_VERDICTS="$PWD/.deploy-verdicts.log"
rm -f "$JBP_DEPLOY_VERDICTS"
# NOTE (Brief 158, Track C): scripts/verify-sitemap-queries.ts used to run
# HERE. It now runs further down, AFTER the seed/backfill scripts, because
# it also asserts that every registered city has a `city_pages` row - run
# it above the seeds and the very deploy that creates a missing row aborts
# before creating it. It is still well before the build swap, so a hard
# failure there still leaves the previous build serving.
# ensure-schema reconciles EVERY CMS table's columns (idempotent
# ADD COLUMN IF NOT EXISTS across all tables), so no editor can hit a
# missing-column 500 again. Then migrate-global-settings seeds the
# offices data. Both are safe no-ops once the DB is in sync.
npx ts-node --project tsconfig.scripts.json scripts/ensure-schema.ts
npx ts-node --project tsconfig.scripts.json scripts/migrate-global-settings.ts
# Brief 154 (Track C): append the Columbus, OH office to the EXISTING
# `global_settings.offices` JSONB. The seed step above only reaches a
# brand-new row (`WHERE offices IS NULL`), which is a no-op on this box
# since offices was seeded long ago - this is the fill-gaps path for an
# existing database. Selects by slug (never index/serial), backs the
# prior value up to brief154_row_backup, appends without reordering or
# touching any of the other 14 offices, and reports ALREADY-APPLIED
# once Columbus exists - a safe no-op on every deploy after the first.
npx ts-node --project tsconfig.scripts.json scripts/add-columbus-office.ts commit
# Brief 217 (Track A): append the Highland Park, IL office (street exactly
# "1904 Green Bay Rd B" - the GBP's, no "#"; map link = its GBP; no office
# phone - the sitewide 773 number) the same way: by slug, backup to
# brief217_row_backup, append-only, ALREADY-APPLIED once it exists (also when
# a Highland Park office was already added by hand in /admin - never
# overwritten or duplicated). Footer office list, footer graph and store
# locator list then show it; the Highland Park town resolves to it through
# Brief 178's own-town rule and no other town moves. Exit 1 only for a
# code/schema fault.
npx ts-node --project tsconfig.scripts.json scripts/add-highland-park-office.ts commit
# Brief 227 (Tracks A + C): append the German Village (Columbus, OH) office -
# the 20th - the same way: slug columbus-german-village-oh (= its office page),
# street exactly "490 City Park Ave, Suite B2", map link = the listing's public
# Google link (CID), and the FIRST office-level phone "(614) 379-4898" (no
# other office gets the key). Also sets its Mainline rating source
# (office_mainline_locations, fill-gap only; it never writes a rating). Backup
# to brief227_row_backup, append-only, ALREADY-APPLIED once present (also when
# added by hand in /admin). Before the swap and the City Pages snapshot on
# purpose: the still-live build already renders the new footer entry, so the
# live check stays byte-identical (its link 404s on that build until the swap,
# minutes). No town changes office. Exit 1 only for a code/schema fault.
npx ts-node --project tsconfig.scripts.json scripts/add-german-village-office.ts commit
# T-024: append the Worthington, OH office - the 21st - the same way (slug
# worthington-oh = its office page; no office phone and no rating source: the
# page shows the Central Ohio number and no office rating). Backup to
# t024_row_backup, append-only, ALREADY-APPLIED once present. Its footer link
# 404s on the still-live build until the swap (minutes). Exit 1 only for a
# code/schema fault.
npx ts-node --project tsconfig.scripts.json scripts/add-worthington-office.ts commit
# Brief 158 (Track A): create the ONE missing `city_pages` row - columbus -
# pre-filled verbatim from src/lib/content/cities/columbus.ts, so
# /admin/city/columbus opens a POPULATED editor instead of the "No CMS
# content found" card. Columbus is the first city born after the WordPress
# migration and every automated row-creating path is driven off the WP
# export, so nothing in this pipeline would ever have created it
# (Brief 157, Q6). The live page does not move: the coverage-area merge is
# `db.X || staticFile.X` per field and every seeded value equals what the
# file already supplies, with `hero_heading_line1` seeded EMPTY so the H1
# stays "Columbus Plumber". Fill-gaps only (a non-empty column is never
# overwritten), backed up to brief158_row_backup, ALREADY-APPLIED once the
# row is populated - a safe no-op on every deploy after the first.
# `-r tsconfig-paths/register` is REQUIRED - it imports the content file
# and the shared sanitizer from src/, which resolve `@/...` path aliases.
npx ts-node --project tsconfig.scripts.json -r tsconfig-paths/register scripts/seed-columbus-city-page.ts commit
# -- Columbus Brief 02 tail: city_pages rows for the Ohio areas -------
# Brief 02 registered 138 Ohio area pages and nothing in this pipeline
# creates a `city_pages` row for a city that never existed in WordPress,
# so they all shipped rowless and the coverage assertion below refused
# the deploy: "137 of 386 registered cities are missing a row".
#
# That gate is right and is being SATISFIED, not worked around: a
# registered city with no row is a page Marketing can see on the live
# site and cannot edit, because the city editor needs a row to load and
# its save path is UPDATE-only.
#
# Every column is seeded EMPTY, and the coverage-area merge in
# src/app/[city]/page.tsx is `db.X || base.X` per field, so every `||`
# still resolves to the checked-in Ohio template content and no live
# page moves. Verified: /dublin, /westerville, /columbus-short-north and
# /columbus all still render exactly one <h1>{City} Plumber</h1> after
# seeding. `hero_heading_line1` is '' deliberately - a non-empty value
# there rewrites the H1 of every one of those indexed pages at once.
#
# MUST stay ABOVE verify-sitemap-queries.ts. Fill-gaps
# (ON CONFLICT DO NOTHING) and one transaction, so it is a clean no-op
# on every deploy after the first.
npx ts-node --project tsconfig.scripts.json -r tsconfig-paths/register scripts/seed-ohio-area-city-pages.ts commit
# Brief 112: create the cms_media catalog table and backfill a row for
# every file already in public/uploads/cms/. Idempotent - CREATE TABLE
# IF NOT EXISTS + INSERT ... ON CONFLICT (url) DO NOTHING, so re-running
# never duplicates rows or clobbers editor-added alt text/captions.
npx ts-node --project tsconfig.scripts.json scripts/migrate-brief-112-media.ts
# Brief 150 (Track D): delete the `.gitkeep` placeholder row(s) the
# step above used to backfill into cms_media (row #398 on the live
# box) — the backfill now skips dotfiles, and this removes what it
# already created. Backup-first (brief150_row_backup), selects by
# filename not id, refuses if a row was ever human-curated, reports
# ALREADY-APPLIED once none remain — a safe no-op on every deploy.
# Runs AFTER the backfill so any row an older build re-inserted in
# the same pipeline is swept too.
npx ts-node --project tsconfig.scripts.json scripts/fix-brief-150-delete-gitkeep-media-row.ts commit
# -- Brief 171: the two data fixes the code alone cannot deliver -------
#
# Both live in the DATABASE, and on this site the DB beats the static
# file for every field it holds. So deploying the code without these
# leaves the homepage rendering the OLD heading ("FIND US") over the
# OLD Chicagoland-only intro, and lists Joliet in the store locator
# with RAVENSWOOD'S street address. That is what happened on the first
# attempt at shipping this; the scripts had only ever been run against
# a developer's localhost Postgres.
#
# `commit` is what makes them deploy-safe: with it, a guard trip
# (a field holding copy the script does not recognise, i.e. someone
# edited it in /admin) prints loudly and exits 0 instead of 3. Without
# it the first Marketing edit to this copy would abort every future
# deploy of the whole site, because this step runs `script_stop: true`.
# Same convention and same reasoning as the Brief 145 fix scripts above.
#
# Both are idempotent read-modify-write patches, guarded per field, so
# re-running on every deploy is a no-op once applied and can never
# overwrite a value a human has since changed.
npx ts-node --project tsconfig.scripts.json scripts/fix-brief-171-office-data.ts commit
npx ts-node --project tsconfig.scripts.json scripts/fix-brief-171-home-copy.ts commit
# Brief 109: seed the "Join Our Team" (/j-blanton-is-hiring) main_pages
# row so its CMS editor loads/saves. Idempotent INSERT ... ON CONFLICT
# DO NOTHING - a safe no-op once the row exists, never clobbers edits.
npx ts-node --project tsconfig.scripts.json scripts/seed-hiring-page.ts
# Brief 110: seed the "Terms of Use & Privacy Policy" (/privacy-policy)
# main_pages row so its CMS editor loads/saves. Idempotent INSERT ...
# ON CONFLICT DO NOTHING - a safe no-op once the row exists, never
# clobbers edits.
npx ts-node --project tsconfig.scripts.json scripts/seed-privacy-policy-page.ts
# Brief 176: seed the "Home Repair: Know Your Consumer Rights"
# (/consumer-rights) main_pages row so its CMS editor loads/saves.
# Idempotent INSERT ... ON CONFLICT DO NOTHING - a safe no-op once the
# row exists, never clobbers edits. Only the editable prose is seeded;
# the verbatim statutory blocks and tables live in code.
npx ts-node --project tsconfig.scripts.json scripts/seed-consumer-rights-page.ts
# Brief 119: invite-based user creation - adds cms_users.status +
# audit columns, makes password_hash nullable, and creates the
# cms_user_invites token table. Idempotent (ADD COLUMN / CREATE
# TABLE IF NOT EXISTS), safe no-op once applied.
npx ts-node --project tsconfig.scripts.json scripts/migrate-invite-users.ts
# Brief 122: stamp imported articles with their original WordPress
# post ID (from the checked-in scripts/data/wp-article-ids.json) so
# the public Knowledge Hub feed can reproduce the live site's
# ordering - all 812 WP articles share a ~33s post_date window, so
# created_at alone can't order them. Idempotent UPDATE by slug of a
# single nullable column; safe no-op re-run on every deploy.
npx ts-node --project tsconfig.scripts.json scripts/backfill-article-wp-ids.ts
# Brief 123: fill blank article hero images from the checked-in
# scripts/data/article-hero-images.json (generated on the dev
# machine from the WP export + live-site fallback). Only rows whose
# image is NULL/'' are updated - editor-set images are never
# overwritten, so re-running on every deploy is a safe no-op.
npx ts-node --project tsconfig.scripts.json scripts/backfill-article-hero-images.ts
# Brief 126: clear dead WordPress image URLs (the 404ing
# Plumbing-Rough-In-800x600.jpg) out of city_pages.hero_image and
# city_service_pages.service_intro_image so those pages use the
# hero_image.webp code fallback like the working pages. Backs up
# affected values to brief126_wp_image_backup first; the LIKE
# predicate matches nothing after the first run, so re-running on
# every deploy is a safe no-op.
npx ts-node --project tsconfig.scripts.json scripts/migrate-brief-126-clear-wp-image-refs.ts
# Brief 140: give the 21 Brief-131 coverage-area cities their legacy
# "We've Got You Covered" body copy from the checked-in
# scripts/data/brief140-city-content.json (generated on the dev machine
# from the WP export - the box has no 146 MB export, same split as
# Briefs 122/123). Those 21 slugs were registered by Brief 131 but never
# got a city_pages row, so the section rendered as a heading + image with
# an empty text column. Allow-listed to exactly those 21 slugs; a city
# whose content_body is already non-empty is skipped, so re-running on
# every deploy is a safe no-op and never clobbers a CMS edit.
# `-r tsconfig-paths/register` is REQUIRED - this script imports the
# shared sanitizer from src/, which resolves `@/...` path aliases. Do not
# drop it when copying this line.
npx ts-node --project tsconfig.scripts.json -r tsconfig-paths/register scripts/backfill-brief131-city-content.ts --commit
# Brief 141 (Track A): fill the three No Drip Club membership prices -
# ndc_price "$29.97" (classic/monthly, pre-existing), ndc_price_1yr
# "$149" and ndc_price_2yr "$229" (the annual offer). ensure-schema
# above creates the two new columns. Only NULL/'' values are filled, so
# an editor's price change is never clobbered and re-running on every
# deploy is a safe no-op. Must run BEFORE the comparison seed: the
# price cards store TOKENS, so unseeded prices render blank cards.
npx ts-node --project tsconfig.scripts.json scripts/seed-brief-141-ndc-prices.ts commit
# Brief 141 (Track F): seed the No Drip Club page's membershipComparison
# block (approved sell-sheet content) and switch content.template_variant
# to 'comparison' - the new template goes live on STAGING, confirmed with
# the marketing lead. The classic variant's content.benefits_card is not
# touched and switching back is one selection in the admin. Each key is
# written only when absent, and an existing template_variant is never
# re-flipped, so a deliberate switch back to 'classic' survives every
# later deploy. `-r tsconfig-paths/register` is REQUIRED (imports src/).
#
# ⚠️ PRODUCTION: do NOT assume this belongs on production. Flipping the
# variant there without the $29.97 → annual price sweep would advertise
# two prices at once - see production-migration-checklist.md.
npx ts-node --project tsconfig.scripts.json -r tsconfig-paths/register scripts/seed-brief-141-ndc-comparison.ts commit
# Brief 143: apply the APPROVED No Drip Club offer copy - 6 service
# headlines, 6 service paragraphs, both stored copies of the Elgin and
# Algonquin city text, and 4 Knowledge Hub article sentences. Backs the
# old value up to brief143_ndc_content_backup first. Every write is
# gated on an EXACT match against the expected old string, so a row an
# editor has since changed is skipped and logged rather than clobbered,
# and a re-run reports "already-applied" and writes nothing - safe on
# every deploy. Staging and dev legitimately hold different data
# (Brief 142 §1.2), so skips are logged, NOT fatal: read the step's
# output after the first deploy to see which rows staging actually had.
npx ts-node --project tsconfig.scripts.json scripts/seed-brief-143-ndc-offer-content.ts commit
# Brief 143 follow-up: the ONE sentence the migration above stopped on
# - article id 464's closing paragraph, which still promised "service
# within 24 hours". Its Brief 143 fragment could not be substituted
# grammatically, so Track E's rule left the row alone and reported it;
# the marketing lead approved a full replacement sentence on
# 2026-08-07 (drops the 24-hour guarantee and the orphaned footnote
# asterisk). Must run AFTER the migration above: both write
# cms_articles.body.html and share brief143_ndc_content_backup, and
# this row is the one that migration deliberately skips. Same exact-
# match gate and the same "already-applied" no-op on re-run, so it is
# safe on every deploy and safe on dev and staging alike.
npx ts-node --project tsconfig.scripts.json scripts/seed-brief-143-article-464-sentence.ts commit
# Brief 145 (Track B): rename the `venetian-cillage` city slug to
# `venetian-village` on the 45 city_service_pages rows carrying it.
# Brief 131 dropped `venetian-cillage` from CITY_REGISTRY as a typo
# duplicate, so all 45 URLs 404 and their content can never render.
# The script backs every row up to brief145_row_backup first, refuses
# to run if a `venetian-village` row already exists for any of those
# services (it never overwrites), and reports "already-applied" once
# no old-slug rows remain - a safe no-op on every deploy after the
# first. `-r tsconfig-paths/register` is REQUIRED: it imports
# CITY_REGISTRY and the city-service registry from src/ to verify the
# rename lands on a route that actually serves. Do not drop it.
#
# If a guard trips it prints a loud banner and exits 0 ON PURPOSE -
# `script_stop: true` means a non-zero exit here would abort the build
# swap and pm2 reload below, turning a data question into an outage.
# Read the step output after a deploy; do not assume silence = applied.
npx ts-node --project tsconfig.scripts.json -r tsconfig-paths/register scripts/fix-brief-145-venetian-cillage-slug.ts commit
# Brief 145 (Track D): collapse `emergency_plumbing_page` back to the
# single row it is supposed to hold (7 on dev, flagged at 4 back in
# Brief 78) and install a UNIQUE INDEX on `(true)` so a second row
# becomes impossible. The duplicates came from seed-cms.ts's
# `ON CONFLICT DO NOTHING`, which is a no-op on the one CMS page table
# with no unique key - that insert is now `INSERT ... WHERE NOT EXISTS`.
# Backs all rows up to brief145_row_backup and REFUSES to delete if the
# rows differ on any content column (which would mean de-duplicating
# could change what /emergency-plumbing renders). Same exit-0 banner
# convention as the Track B step above.
npx ts-node --project tsconfig.scripts.json scripts/fix-brief-145-emergency-plumbing-dedupe.ts commit
# Brief 146 (Track A): port the APPROVED Gas Lines copy into the
# `gas-lines` sub_service_pages row. MUST run before the swap below,
# because that build repoints /gas-lines at SubServicePageView - onto
# this row. Brief 145 (D-4) found the row unfit to render (scraped
# WordPress nav-menu text in intro_body, empty problems/CTA fields), so
# shipping the route change without this would visibly degrade the page.
# TEXT ONLY - it never writes hero_image/f_image/f3_image, because
# marketing's CMS image uploads on that row are the whole point of the
# brief. It patches the `blocks` JSONB in place when the row has one
# (staging may; dev does not), first instance per type, images untouched.
# ONE-TIME: the backup row in brief146_row_backup is the applied-marker,
# so a later CMS edit to this copy is never re-clobbered by a deploy.
# `-r tsconfig-paths/register` is REQUIRED - it imports the shared
# sanitizer from src/. Same exit-0 banner convention as the steps above.
npx ts-node --project tsconfig.scripts.json -r tsconfig-paths/register scripts/seed-brief-146-gas-lines-content.ts commit
# Brief 146 (Track D) + Brief 148 (Track B): delete the phantom
# `gas-lines-chicago` sub_service_pages row (Brief 145 D-5; its URL 301s
# to /gas-lines so nothing on it can ever render) plus any orphan drafts
# for that slug.
#
# `--approved-id=48` is marketing's 2026-08-08 approval, carried as an
# argument rather than baked into the script. The content-divergence
# guard is BLOCKING again (Brief 147 had made it report-only for every
# future run to unstick this one delete); the flag answers it for this
# row only, and only because the row is unreachable behind the 301.
# Id 48 is the dev/Brief-145 serial - staging's may differ, and the
# script says so loudly and continues, because the selector is the slug.
# The delete can never touch id 26 (`gas-lines`, marketing's live copy
# and images): different slug, and the transaction rolls back unless
# exactly one row goes. Reports "already-applied" once the row is gone.
npx ts-node --project tsconfig.scripts.json scripts/fix-brief-146-delete-gas-lines-chicago.ts commit --approved-id=48
# Brief 147 (Track A): the Brief 146 content port did NOT reach staging -
# /gas-lines went live with no copy on it and marketing re-typed the
# approved text by hand on 2026-08-08. Their text is now the source of
# truth, but the page is still not whole: staging renders an EMPTY Final
# CTA heading and the fallback CTA photo, i.e. cta_heading/cta_body are
# blank (the section Brief 146 mapped into the Final CTA block).
#
# This step FILLS THE GAPS ONLY. A field is written when it is empty or
# still holds the identifiable pre-146 scraped-nav junk; anything an
# editor has typed - even a reworded version of the brief's copy - is
# reported and left alone. The three image columns are NEVER written and
# are asserted unchanged afterwards. If the row's `blocks` array has no
# instance for a section, one is inserted, because approved copy sitting
# in a column nothing reads is the exact failure this brief closes.
# Deliberately has NO applied-marker: it is a fill-the-gaps pass, not a
# one-time port, so it stays correct on every deploy and reports
# `ALREADY-APPLIED` once nothing is empty.
# `-r tsconfig-paths/register` is REQUIRED - it imports from src/.
npx ts-node --project tsconfig.scripts.json -r tsconfig-paths/register scripts/fix-brief-147-gas-lines-content-verify.ts commit
# Brief 147 (Track C): strip the duplicated "| J. Blanton Plumbing" out of
# stored CMS meta-titles. Brief 146 §6.1 already stops the DOUBLED <title>
# from rendering (pageTitle() normalizes at the boundary, and that stays) -
# this cleans the stored values so an editor opening the meta-title field
# no longer sees a redundant suffix and assume it is required.
# Trailing suffix only: a brand name mid-string is marketing copy and is
# left alone, and cms_articles.title (the visible H1) is reported, never
# rewritten. Does NOT bump version/updated_at - it changes no rendered
# output, so it must not move 200+ sitemap lastmods or invalidate the
# optimistic-lock token of an editor who has a page open. Idempotent:
# reports `ALREADY-APPLIED` once nothing ends in the suffix.
# `-r tsconfig-paths/register` is REQUIRED - it imports @/lib/seo.
npx ts-node --project tsconfig.scripts.json -r tsconfig-paths/register scripts/fix-brief-147-meta-title-suffix.ts commit
# Brief 149 (Tracks A + B): make `sub_service_pages` fit to render for
# /sewer-rodding (id 2) and /hydro-jetting (id 23) BEFORE the swap below
# repoints those routes at SubServicePageView. This ordering is the whole
# Brief 146 lesson - that release flipped /gas-lines onto a row nothing had
# filled and shipped a page with no copy on it.
#
# FILL-THE-GAPS, not a copy-over: a field already holding real content is
# kept. That matters here - staging's rows carry human-written copy that has
# never rendered (the Brief 145 D-1 "edits go into the void" symptom), and
# this brief exists to make it render, not to bulldoze it. Only empty fields
# and the four specifically identified junk values (problems_heading
# "aaaaaa", a paragraph pasted into problems_items, scraped WordPress nav
# text in intro_body, raw &#039; entities in meta_description) are written.
# It also INSERTS the three sections that had no block type until this brief
# (relatedServices + two textSection instances) at their historical
# positions - without them the flip would silently drop three sections.
# No applied-marker: a fill-the-gaps pass stays correct on every deploy and
# reports ALREADY-APPLIED once nothing is empty.
# `-r tsconfig-paths/register` is REQUIRED - it imports from src/.
npx ts-node --project tsconfig.scripts.json -r tsconfig-paths/register scripts/seed-brief-149-subservice-consolidation.ts commit
# Brief 149 (Tracks A + B, step 3): retire the now-unread
# `service_category_pages` rows 25 (sewer-rodding) and 24 (hydro-jetting),
# plus the 4 `service_subcategories` rows FK'd to them (the DB mirror of the
# "More ... Solutions" cards, which now live in the relatedServices block).
# Two editable records for one page is the confusion this brief ends.
# REFUSES unless the route is already repointed AND the sub_service_pages row
# is published, has a hero_heading, and carries every required block - i.e.
# it will not delete the old source until the new one demonstrably works.
# Must run AFTER the seed above. Same exit-0 banner convention.
npx ts-node --project tsconfig.scripts.json scripts/retire-brief-149-legacy-sources.ts commit
# Brief 149 (Track C): fill blank `city_pages` / `main_pages` meta_title and
# meta_description with the value each page renders today. The build above
# wires those fields into generateMetadata (they were editable and read by
# nothing); without this backfill an editor would open a city page and see an
# EMPTY SEO Title field with no way to know the page has a title at all.
# Only blank fields are written - never an editor's SEO copy - and the write
# is re-guarded on still-blank, so a concurrent save is not clobbered.
# Deliberately does NOT bump version/updated_at: the value written is the
# value already rendering, so it must not move 248 sitemap lastmods.
# Idempotent - reports ALREADY-APPLIED once nothing is blank.
# `-r tsconfig-paths/register` is REQUIRED - it imports from src/.
npx ts-node --project tsconfig.scripts.json -r tsconfig-paths/register scripts/backfill-brief-149-page-meta.ts commit
# Brief 155: strip a leaked content-outline label ("H1: ", "H2: ") off the
# FRONT of four CMS heading columns (city_pages.hero_heading_line1/2,
# city_service_pages.service_intro_heading/secondary_heading). A batch of
# south-suburbs copy was authored from a labelled outline and the label was
# pasted into the CMS field along with the copy, so the literal string
# "H1:" was rendering inside the visible <h1> on money pages like
# /tinley-park and /joliet/water-heater-repair.
# Schema-driven (information_schema), not a hard-coded id list, so it also
# catches anything that ships between the July scoping pass and this
# deploy. Every write is guarded on the exact old value (WHERE id = $1 AND
# col = $2), so a concurrent editor save is skipped, never clobbered - and
# version/updated_at are deliberately left untouched (see the Brief 155
# report for what was verified to support that). Idempotent: a field that
# no longer matches the leading-label pattern is never touched again, so
# this is a safe no-op on every deploy after the first.
npx ts-node --project tsconfig.scripts.json scripts/strip-leaked-heading-labels.ts commit
# -- Brief 159: the version-status model -------------------------------
# ORDER MATTERS and the two are a pair:
#   1. the MIGRATION adds `page_drafts.is_published` + its partial unique
#      index, and the derived `status` column on every live content table.
#      It FAILS if a `status` column is missing afterwards (schema). It
#      asserts "no row is draft" ONLY for tables it added the column to in
#      that same run — the one case where it could have unpublished a page.
#      Drafts that already exist are printed (ids + slugs) as information
#      and never fail the deploy. (Brief 186: the old every-deploy "ZERO
#      drafts" assertion blocked runs #110/#111 over one draft article.)
#   2. the SEED then answers, for every PUBLISHED page, WHICH version is
#      live: it marks the most recently published version where there is
#      one, and otherwise snapshots the live row as "Version 1 — live".
#      Pages an editor has left unpublished are skipped (Brief 186) — the
#      seed must not invent a Published version for a page that 404s.
#
# THE RULE FOR EVERY STEP IN THIS FILE (Marketing, 2026-09-23 — Brief 186):
#   "A CMS has to work regardless of the state of its content. An article,
#    page or city being a draft, published, unpublished or newly approved is
#    a normal day in the CMS. It must never break a deploy."
# A step may exit non-zero ONLY for a code/schema fault (missing column,
# SQL error, crash, bad config). Anything an editor can cause from /admin —
# status, drafts, counts, which version is live, edited or emptied copy —
# is REPORTED (banner + PIPELINE VERDICT) and the step exits 0.
# Both are idempotent and fill-gaps-only; on every deploy after the first
# they print ALREADY-APPLIED and touch nothing.
#
# `commit` is explicit per the Brief 147 rule: a pipeline step that omits
# it now EXITS NON-ZERO rather than silently dry-running.
npx ts-node --project tsconfig.scripts.json -r tsconfig-paths/register \
  scripts/migrate-brief-159-version-status.ts commit
npx ts-node --project tsconfig.scripts.json -r tsconfig-paths/register \
  scripts/seed-brief-159-baseline-versions.ts commit
# -- Brief 100: septic language cleanup (Knowledge Hub) ---------------
# A prospect called sales to say the site "states that we pump out septic
# systems". We do not. Six published articles (ids 67, 111, 116, 124, 131,
# 168) carried copy that read as a septic OFFER rather than background -
# one hyperlinked "pumping" into our own ejector-pump guide, another said
# "a plumber can still retrieve it" about an item in a septic tank - on
# pages carrying booking CTAs.
#
# Content only: it rewrites `cms_articles.body.html` on exactly those six
# ids and nothing else. Every write is gated on the EXACT expected old
# string appearing exactly once and on the id AND slug both matching (ids
# are not portable between databases), backs the old value up to
# `brief100_septic_backup` first, and re-runs as a no-op reporting
# ALREADY-APPLIED - safe on every deploy.
#
# ORDER MATTERS: it runs AFTER the Brief 159 pair above. Under Brief 159
# an article's content lives in `cms_articles` AND in the `page_drafts`
# row with is_published = true; fixing only the first leaves the septic
# wording one "publish Version 1" click away from coming back. Running
# here means the version rows exist, so the script syncs both halves in
# one transaction.
#
# THE COPY CARRIES NO LICENSING OR REFERRAL CLAIM, deliberately (brief
# revision 2026-09-21). "Requires a licensed septic contractor, not a
# plumber" is false as an exclusivity claim - Illinois licenses septic
# pumping separately (225 ILCS 225) but a plumbing company may hold that
# licence too. The copy states only what we service.
#
# HARD RULE, and the reason a red step here is a CONTENT question and not
# a code one: the brief allows exactly 6 rows or none. If any row does not
# match (dev, staging and production legitimately hold different content),
# the whole transaction ROLLS BACK and the script prints a loud banner and
# exits 0 ON PURPOSE - a non-zero exit would trip `set -e` and abort the
# build swap and the pm2 reload below, turning a content question into an
# outage (the Brief 145 rule). Read the step output; the PIPELINE VERDICT
# line says APPLIED, ALREADY-APPLIED or NOT-APPLIED (guard tripped). Do
# not assume silence means applied.
#
# `-r tsconfig-paths/register` is REQUIRED: the script imports the shared
# sanitizer and changelog helper from src/. Do not drop it.
npx ts-node --project tsconfig.scripts.json -r tsconfig-paths/register \
  scripts/fix-brief-100-septic-language.ts commit
# -- Brief 160: city "We've got you covered" heading + section image ---
# ORDER MATTERS and the two are a pair, same shape as Brief 159 above:
#   1. the MIGRATION adds `city_pages.covered_heading` and
#      `covered_image`. Both are additive with a '' default and are
#      also in ensure-schema.ts, so this is normally a no-op that
#      reports ALREADY-APPLIED; it stays here so the column is
#      guaranteed present before the seed runs against it.
#   2. the SEED writes, into each coverage-area row, the exact
#      heading that row already renders ("WE'VE GOT YOU COVERED,
#      {City}", rebuilt from CITY_REGISTRY — not hand-typed). It is
#      fill-gaps-only and guarded on the value still being empty, so
#      it never overwrites a heading Marketing has edited and is a
#      no-op on every deploy after the first.
# Nothing on any page changes wording: an empty field renders the
# template literal, and the seed writes that same literal.
npx ts-node --project tsconfig.scripts.json -r tsconfig-paths/register \
  scripts/migrate-brief-160-city-covered-fields.ts commit
npx ts-node --project tsconfig.scripts.json -r tsconfig-paths/register \
  scripts/seed-brief-160-covered-headings.ts commit
# -- Brief 179: city_pages.hero_video_url ----------------------------
# Additive, '' default, also in ensure-schema.ts, so this normally
# reports ALREADY-APPLIED. It ships AHEAD of the code that reads the
# column (Brief 179 hard rule 7 / the Brief 171 precedent): a failed
# deploy then leaves the DATABASE ahead of the app, not the app
# querying a column that does not exist. No seed — blank is the
# correct value on every row and means "render the hero image as a
# still", so no page changes on the strength of this migration.
npx ts-node --project tsconfig.scripts.json -r tsconfig-paths/register \
  scripts/migrate-brief-179-city-hero-video.ts commit
# -- Brief 233 (Track A): KH taxonomy rename + 2 topics + filter switch --
# MUST stay ABOVE the Brief 187 migration below — the resurrection trap.
# The 187 seed inserts KH_TOPIC_SEED on EVERY deploy (ON CONFLICT DO
# NOTHING); the seed now says in-the-community, so this rename has to
# land first or the 187 seed would create an empty in-the-community row
# next to company-news. Renames the "Company News" topic IN PLACE (same
# kh_terms id → "In the Community" / in-the-community; its article tags,
# intro, switches and sort order carry over), adds the additive
# kh_terms.show_in_filter (default true) and INSERTS ONLY the topics
# Seasonal + Straight Answers (noindex, out of the filter row). No
# kh_terms table (fresh DB) → NOT-APPLIED, exit 0 (the 187 step seeds the
# new slugs). Both topic rows present → CONFLICT reported, nothing
# renamed or deleted, exit 0 (Brief 186). Every later deploy reports
# ALREADY-APPLIED. Non-zero only on an SQL/schema fault.
npx ts-node --project tsconfig.scripts.json -r tsconfig-paths/register \
  scripts/migrate-brief-233-kh-taxonomy.ts commit
# -- Brief 187: Knowledge Hub topics + locations ----------------------
# Creates `kh_terms` + `cms_article_terms` and seeds the 9 topics, the 2
# regions and every CITY_REGISTRY city (fill-gaps, keyed on type+slug:
# an existing row's name / intro / "Show in Google" switch is NEVER
# overwritten). ADDITIVE ONLY — two new tables, no rename/drop, and
# `cms_articles.category` is untouched — because this commits while the
# OLD build is still serving. Writes NO article tags (Stop 2 does that,
# separately, once Marketing approves). Reports ALREADY-APPLIED on every
# deploy after the first. Exits non-zero only on a schema fault (a table
# or index missing afterwards, or an SQL error), never on content state.
# MUST stay ABOVE verify-sitemap-queries.ts: that step probes the new
# `khTerms` sitemap query, which needs these tables to exist.
# `-r tsconfig-paths/register` is REQUIRED: the city list comes from src/.
npx ts-node --project tsconfig.scripts.json -r tsconfig-paths/register \
  scripts/migrate-brief-187-kh-taxonomy.ts commit
# -- Brief 187 Stop 2: apply Marketing's APPROVED article tags ---------
# Reads scripts/data/brief-187-article-tags-approved.csv (805 approved
# rows, Marketing decision 2026-09-24: every row with a topic, with
# body-only and ambiguous locations removed). Matches articles by SLUG
# (ids are not portable between databases) and sets each approved
# article's tags to exactly the CSV's ONCE: every applied row is recorded
# in brief187_article_tags_applied and never written again, so a retag an
# editor makes later in /admin survives every future deploy. Every deploy
# after the first reports ALREADY-APPLIED and writes nothing. (A row whose
# tags are corrected in the CSV gets a new key and applies once more.)
# Backs the affected rows up to brief187_article_terms_backup first and
# syncs `content.terms` on each article's PUBLISHED version row in the
# same transaction (article content lives in two places). An unknown
# name or a missing article rejects that ROW, is listed, and exits 0 -
# content state never fails a deploy (Brief 186). The script is its own
# guard: no CSV -> NOT-APPLIED, exit 0. Do NOT add `|| true`.
# MUST stay AFTER the migration above (it needs the tables and terms).
npx ts-node --project tsconfig.scripts.json -r tsconfig-paths/register \
  scripts/apply-brief-187-article-tags.ts commit
# -- Brief 188: Knowledge Hub Phase 2 ------------------------------------
# 1. MIGRATION (additive only, commits while the OLD build serves):
#    `cms_article_related` (hand-picked related articles), nullable
#    `kh_terms.service_href` / `service_cta_text` + their topic seed, and
#    a ONE-TIME remap of the Related Articles block's "category" values
#    onto topic slugs. Both data writes are recorded in `brief188_applied`
#    and never repeated, so a link Marketing later clears stays cleared.
#    Unmappable block values are reported and left as they are (exit 0).
#    MUST run before the new build serves: the new code reads the columns.
# 2. DATA: the 7 "No signal" articles -> primary topic Plumbing Tips, only
#    where the article still has no primary topic. Apply-once via the same
#    ledger; syncs each article's published version row. Exit 0 on content
#    state (missing article / already tagged are reported, not fatal).
# Both MUST stay after the Brief 187 steps above and above
# verify-sitemap-queries.ts. `-r tsconfig-paths/register` is REQUIRED.
npx ts-node --project tsconfig.scripts.json -r tsconfig-paths/register \
  scripts/migrate-brief-188-kh-phase-2.ts commit
npx ts-node --project tsconfig.scripts.json -r tsconfig-paths/register \
  scripts/apply-brief-188-untagged-articles.ts commit
# -- Brief 190: Article V2 template ---------------------------------------
# Adds `cms_articles.template` (TEXT, default 'article') and `cms_articles.v2`
# (JSONB, default '{}'). ADDITIVE ONLY, and ships AHEAD of the code that reads
# them: it commits while the OLD build is serving, which never selects either
# column. Every existing article gets 'article' through the column DEFAULT and
# renders exactly as before. Writes NO content (no body, status, tag or
# template of any row). Also in ensure-schema.ts, so this normally reports
# ALREADY-APPLIED. Draft articles / unpublished versions / V2 articles are
# printed as information; exits non-zero ONLY if a column is missing or
# mistyped afterwards, or the SQL errors (Brief 186). Do NOT add `|| true`.
npx ts-node --project tsconfig.scripts.json -r tsconfig-paths/register \
  scripts/migrate-brief-190-article-v2.ts commit
# -- Brief 192: Central Ohio phone in Global Settings ---------------------
# Adds global_settings.central_ohio_phone_display / _href (nullable TEXT,
# also in ensure-schema.ts) and seeds 614-547-6516 ONCE, only if both are
# still empty (ledger brief192_applied): a value Marketing edits or clears
# later is never touched again. A missing settings row or an existing value
# is reported and exits 0; only a schema/SQL fault exits non-zero (Brief 186).
# Do NOT add `|| true`.
npx ts-node --project tsconfig.scripts.json -r tsconfig-paths/register \
  scripts/migrate-brief-192-central-ohio-phone.ts commit
# -- Brief 191: the Columbus launch article (Article V2) -----------------
# CREATE-ONCE: creates /knowledge-hub/now-serving-columbus-central-ohio
# (live row + tags + related + a published "Version 1 — live" version) only
# if no article has that slug. Every deploy after the first reports
# ALREADY-EXISTS and writes nothing — editors own the article from then on.
# Guarded on content state (report + exit 0, nothing written): the Central
# Ohio phone must be exactly 614-547-6516 (the script never writes it), and
# the columbus office, in-the-community topic (was company-news) and central-ohio location must exist.
# MUST stay AFTER the Brief 192 migration above (it reads the Central Ohio
# phone) and the Brief 187/188 steps (tags, related). Do NOT add `|| true`.
# `-r tsconfig-paths/register` is REQUIRED: it uses the app's sanitizers.
npx ts-node --project tsconfig.scripts.json -r tsconfig-paths/register \
  scripts/seed-brief-191-columbus-article.ts commit
# -- Brief 195: the Highland Park launch article, UNPUBLISHED (Article V2) --
# CREATE-ONCE: creates /knowledge-hub/j-blanton-plumbing-opens-highland-park-office
# as a DRAFT (live row status 'draft' + tags + related + ONE unpublished
# "Version 1 — for review" version) only if no article has that slug. The
# public URL keeps 404ing until Marketing clicks Publish in /admin; managers
# read it at /review/knowledge-hub/<slug> (Basic Auth, src/middleware.ts).
# Every deploy after the first reports ALREADY-EXISTS and writes nothing.
# Missing in-the-community / chicagoland term or no CMS user → NOT-APPLIED, exit
# 0, nothing written; missing Brief 190 columns → exit 1 (schema). It never
# touches global_settings (the Highland Park office is deliberately NOT
# added there before approval). Same `-r tsconfig-paths/register` need as
# Brief 191. Do NOT add `|| true`.
npx ts-node --project tsconfig.scripts.json -r tsconfig-paths/register \
  scripts/seed-brief-195-highland-park-article.ts commit
# -- Brief 198: hose bib & irrigation fall checklist, UNPUBLISHED (Article V2)
# CREATE-ONCE: creates /knowledge-hub/hose-bib-irrigation-fall-checklist as a
# DRAFT (live row status 'draft' + tags + related + ONE unpublished "Version 1
# — for review" version) with PHOTO PLACEHOLDER images, only if no article has
# that slug. The public URL keeps 404ing until Marketing clicks Publish;
# managers read it at /review/knowledge-hub/<slug> (the Brief 195 route).
# Every deploy after the first reports ALREADY-EXISTS and writes nothing.
# Missing plumbing-tips / chicagoland term or no CMS user → NOT-APPLIED, exit
# 0, nothing written; missing Brief 190 columns → exit 1 (schema). A related
# pick that is missing or unpublished is skipped and reported. Never touches
# global_settings. Same `-r tsconfig-paths/register` need as Brief 191.
# Do NOT add `|| true`.
npx ts-node --project tsconfig.scripts.json -r tsconfig-paths/register \
  scripts/seed-brief-198-hose-bib-fall-checklist.ts commit
# -- Brief 201: that draft's REAL PHOTOS + two "Image + text" components -----
# One time: adds "Version 2 — real photos" (unpublished) and puts the live row
# (still status 'draft') on it, so the review link shows the new hero, the
# checklist / frost-free components and the 3 new body photos. Guarded, and
# editor state wins: no article → NOT-APPLIED (no article); not a draft →
# NOT-APPLIED (not a draft); the latest version or the live row no longer
# equals the Brief 198 seed payload → NOT-APPLIED (edited in admin), naming
# the fields; all exit 0, nothing written. Later deploys: ALREADY-APPLIED.
# Exit 1 only on a code/schema fault. Version 1 is never touched. MUST stay
# after the Brief 198 seed. Do NOT add `|| true`.
npx ts-node --project tsconfig.scripts.json -r tsconfig-paths/register \
  scripts/update-brief-201-hose-bib-images.ts commit
# -- Brief 201 review round 1: no caption under the frost-free diagram ------
# Clears components[frost-free].media.image_caption on the live row + every
# version carrying it, only while each still holds the original caption;
# edited → NOT-APPLIED (edited in admin), exit 0, nothing written. Later
# deploys: ALREADY-APPLIED. Exit 1 only on a schema/code fault. MUST stay
# after the Brief 201 update. Do NOT add `|| true`.
npx ts-node --project tsconfig.scripts.json -r tsconfig-paths/register \
  scripts/update-brief-201-review-1.ts commit
# -- Brief 201 review round 2: intro says "thousands of dollars", no $3,600 --
# Rewrites that one clause on the live row + every version, only while each
# still holds the seeded wording exactly once; edited → NOT-APPLIED (edited in
# admin), exit 0, nothing written. Later deploys: ALREADY-APPLIED. Exit 1
# only on a schema/code fault. MUST stay after round 1. Do NOT add `|| true`.
npx ts-node --project tsconfig.scripts.json -r tsconfig-paths/register \
  scripts/update-brief-201-review-2.ts commit
# -- Brief 201 review round 3: intro "up to thousands of dollars", no Angi
# link; the No Drip Club sentences in the closing section removed. Live row +
# every version, only while each passage is in a recognised form (round 2's
# or the seeded wording); edited → NOT-APPLIED (edited in admin), exit 0.
# Later deploys: ALREADY-APPLIED. Exit 1 only on a schema/code fault. MUST
# stay after round 2. Do NOT add `|| true`.
npx ts-node --project tsconfig.scripts.json -r tsconfig-paths/register \
  scripts/update-brief-201-review-3.ts commit
# -- Brief 202: keyword tweaks + RENAME to how-to-winterize-outdoor-faucets-spigots
# One time: adds "Version 3 — keyword tweaks" (unpublished), moves the
# article's versions/history to the new slug and puts the still-draft live row
# on Version 3. Guards (all exit 0, nothing written): no article → NOT-APPLIED
# (no article); not a draft → NOT-APPLIED (not a draft); latest version or
# live row no longer = Version 2 as Brief 201 + its review rounds left it →
# NOT-APPLIED (edited in admin), naming fields; new slug used elsewhere →
# NOT-APPLIED (slug taken). Later deploys: ALREADY-APPLIED. Exit 1 only on a
# schema/code fault. ⚑ Every script above in this chain (198 seed, 201,
# 201 rounds 1–3) finds the article under EITHER slug via
# scripts/lib/hose-bib-article.ts — without that, the 198 seed would create a
# duplicate at the old slug on the next deploy (CLAUDE.md gotcha 27). MUST stay
# after the Brief 201 review round 3 step. Do NOT add `|| true`.
npx ts-node --project tsconfig.scripts.json -r tsconfig-paths/register \
  scripts/update-brief-202-hose-bib-keywords.ts commit
# -- Brief 199: Columbus "older homes" article, UNPUBLISHED (Article V2) ----
# CREATE-ONCE: creates
# /knowledge-hub/older-homes-plumbing-problems-grandview-clintonville-german-village
# as a DRAFT (live row status 'draft' + tags + related + ONE unpublished
# "Version 1 — for review" version) only if no article has that slug. The
# public URL keeps 404ing until Marketing clicks Publish; managers read it at
# /review/knowledge-hub/<slug> (the Brief 195 route). Every deploy after the
# first reports ALREADY-EXISTS and writes nothing. Missing sewers /
# central-ohio term, no/non-OH columbus office, a Central Ohio phone that is
# not 614-547-6516, or no CMS user → NOT-APPLIED, exit 0, nothing written.
# Exit 1 (code/schema): missing Brief 190 columns, or the sanitized body holds
# no <table> (article-body table support, Brief 199 Track B, not active).
# Never touches global_settings. Same `-r tsconfig-paths/register` need as
# Brief 191. Do NOT add `|| true`.
npx ts-node --project tsconfig.scripts.json -r tsconfig-paths/register \
  scripts/seed-brief-199-columbus-older-homes.ts commit
# -- Brief 199 review round 1: four edits to that UNPUBLISHED draft ---------
# Takeaway 1 wording, the table lead-in removed, the clay-pipe photo moved up,
# [[office-map]] at the end of "Neighborhood by Neighborhood". Surgical and
# one-time: applied to the live row + every version only while each anchor is
# still unique and takeaway 1 is as seeded; otherwise NOT-APPLIED (editors own
# the article), exit 0, nothing written. Later deploys: ALREADY-APPLIED.
# Exit 1 only on a code fault. MUST stay after the seed. Do NOT add `|| true`.
npx ts-node --project tsconfig.scripts.json -r tsconfig-paths/register \
  scripts/update-brief-199-older-homes-review-1.ts commit
# -- Brief 199 review round 2: takeaways 3 + 4 → one bullet; the intro's ---
# "If you own…" paragraph removed. Same contract as round 1: one time, live
# row + every version, only while the takeaways are still round 1's four and
# the paragraph is there exactly once; otherwise NOT-APPLIED, exit 0.
# MUST stay after round 1. Do NOT add `|| true`.
npx ts-node --project tsconfig.scripts.json -r tsconfig-paths/register \
  scripts/update-brief-199-older-homes-review-2.ts commit
# -- Brief 199 review round 3: the "On older homes, we pay close attention --
# to the joints…" paragraph removed. Same contract: one time, live row +
# every version, only while the paragraph is there exactly once in each;
# otherwise NOT-APPLIED, exit 0. Keep after round 2. Do NOT add `|| true`.
npx ts-node --project tsconfig.scripts.json -r tsconfig-paths/register \
  scripts/update-brief-199-older-homes-review-3.ts commit
# -- Brief 203: the older-homes draft → "Version 2 — Worthington revision" --
# Worthington replaces Clintonville (25 verbatim changes), the clintonville
# tag goes, and the article is RENAMED to
# old-house-plumbing-problems-grandview-worthington-german-village (it stays
# a draft). One time: a "Version 2 — Worthington revision" version →
# ALREADY-APPLIED. No article, not a draft, edited in /admin, new slug taken,
# an anchor missing → NOT-APPLIED, exit 0, nothing written. Exit 1 only on a
# schema/code fault. The 199 seed and rounds 1–3 above find the article under
# EITHER slug (scripts/lib/older-homes-article.ts) — that is what stops the
# next deploy re-seeding the old slug (CLAUDE.md gotcha 27). MUST stay after
# round 3. Do NOT add `|| true`.
npx ts-node --project tsconfig.scripts.json -r tsconfig-paths/register \
  scripts/update-brief-203-older-homes-worthington.ts commit
# -- Brief 203 review round 1: the "Need a plumber in Worthington? Our -----
# Columbus team can help." paragraph removed. One time; only rows that hold
# it are edited (Version 1 never had it), and only while the live row and the
# newest version hold it exactly once; otherwise NOT-APPLIED, exit 0. Either
# slug. MUST stay after the 203 step. Do NOT add `|| true`.
npx ts-node --project tsconfig.scripts.json -r tsconfig-paths/register \
  scripts/update-brief-203-older-homes-review-1.ts commit
# -- Brief 210: the older-homes article → "Version 3 — final" + PUBLISHED --
# One time: copies the newest version with ONE sentence changed (the City of
# Columbus sewer-installer licence clause in the Worthington subsection goes)
# into "Version 3 — final" via createDraft, then publishes it via publishDraft
# — the admin's own Status → Published path — in one transaction (a failure
# rolls both back: FAILED (publish), exit 0). The public URL goes 404 → 200.
# Later deploys: ALREADY-APPLIED. No article / two articles, published in
# /admin without Version 3, Version 3 unpublished afterwards, the sentence not
# exactly once, live row ≠ newest version, licence wording elsewhere, or no CMS
# user → NOT-APPLIED, exit 0, nothing written. Exit 1 only on missing schema.
# The 199 seed, rounds 1–3 and the two 203 steps above must stay no-ops on
# the published article (they are: ALREADY-*). MUST stay after the Brief 203
# review round 1 step. Do NOT add `|| true`.
npx ts-node --project tsconfig.scripts.json -r tsconfig-paths/register \
  scripts/publish-brief-210-older-homes.ts commit
# -- Brief 213: "Plumbing Emergency" V2 rewrite, UNPUBLISHED version ---------
# One time: adds "Version N — V2 rewrite (for review)" (template article-v2,
# the new copy and hero, terms + related copied from the live row) to the
# EXISTING, PUBLISHED article /knowledge-hub/5-signs-you-need-to-call-an-
# emergency-plumber via createDraft. is_published = FALSE — the public URL
# keeps serving today's V1 page byte-identically until Marketing clicks
# Publish in /admin; this step NEVER publishes. The live row, its tags,
# related picks and every earlier version are fingerprinted before/after
# (must be identical). Later deploys (incl. after Marketing publishes):
# ALREADY-APPLIED. No article / two articles, article not published, already
# V2, newest version ≠ live row (pending edits), uncopyable terms/related, or
# no CMS user → NOT-APPLIED, exit 0, nothing written. Exit 1 only on missing
# schema. Do NOT add `|| true`.
npx ts-node --project tsconfig.scripts.json -r tsconfig-paths/register \
  scripts/seed-brief-213-plumbing-emergency-v2.ts commit
# -- Brief 207: Deerfield "Orphans of the Storm" donation, UNPUBLISHED (V2) --
# CREATE-ONCE: creates
# /knowledge-hub/deerfield-animal-shelter-donation-orphans-of-the-storm as a
# DRAFT (live row status 'draft' + tags + related + ONE unpublished "Version 1
# — for review" version) with PHOTO PLACEHOLDER images, only if no article has
# that slug. The public URL keeps 404ing until Marketing clicks Publish;
# managers read it at /review/knowledge-hub/<slug> (the Brief 195 route).
# Every deploy after the first reports ALREADY-EXISTS and writes nothing.
# Tags: in-the-community + chicagoland + deerfield + riverwoods; a missing city
# term is created Brief 187-style (under chicagoland, Show in Google off) in
# the same transaction. Missing in-the-community / chicagoland, a deerfield or
# riverwoods term that is NOT a chicagoland location, or no CMS user →
# NOT-APPLIED, exit 0, nothing written; missing Brief 190 columns → exit 1.
# A related pick that is missing or unpublished is skipped and reported.
# Never touches global_settings. A later RENAME must follow Brief 202
# (CLAUDE.md gotcha 27). Same `-r tsconfig-paths/register` need as Brief 191.
# Do NOT add `|| true`.
npx ts-node --project tsconfig.scripts.json -r tsconfig-paths/register \
  scripts/seed-brief-207-deerfield-orphans-of-the-storm.ts commit
# -- Brief 207 follow-up: that draft's REAL IMAGES (Marketing, 2026-10-13) --
# One time: adds "Version 2 — real photos" (unpublished) and puts the live row
# (still status 'draft') on it: team photo as the hero, the truck of food in
# "What Did…", the shelter sign in "Who Is…", the Unclogs for Dogs logo in
# "What Is Unclogs for Dogs?". Guarded, and editor state wins: no article →
# NOT-APPLIED (no article); not a draft → NOT-APPLIED (not a draft); the
# latest version or the live row no longer equals the Brief 207 seed payload
# → NOT-APPLIED (edited in admin), naming the fields; all exit 0, nothing
# written. Later deploys: ALREADY-APPLIED. Exit 1 only on a code/schema
# fault. Version 1 is never touched. MUST stay after the Brief 207 seed.
# Do NOT add `|| true`.
npx ts-node --project tsconfig.scripts.json -r tsconfig-paths/register \
  scripts/update-brief-207-real-photos.ts commit
# -- Brief 207 follow-up 2: new TITLE + SUBTITLE, no photo captions -----
# Marketing 2026-10-13. One time: adds "Version N — new title, subtitle, no
# photo captions" (unpublished) and applies the same edits to the still-draft
# live row: title / excerpt / subtitle, and the hero + truck-photo captions
# removed (generic campaign photos, not this donation). Guarded on its OWN
# fields: title/subtitle changed in /admin since the seed → NOT-APPLIED
# (edited in admin); not a draft / no article → NOT-APPLIED; all exit 0,
# nothing written. A caption already changed in /admin is left alone and
# named in the verdict. Later deploys: ALREADY-APPLIED. Exit 1 only on a
# code/schema fault. MUST stay AFTER the real-photos step (its guard expects
# the seed's title; it adds the captions removed here). Do NOT add `|| true`.
npx ts-node --project tsconfig.scripts.json -r tsconfig-paths/register \
  scripts/update-brief-207-title-captions.ts commit
# -- Brief 207 follow-up 3: PHOTOS FROM THE ACTUAL EVENT (2026-10-13) ------
# One time: adds "Version N — event photos" (unpublished) and applies the same
# edits to the still-draft live row: the check-handover hero with its caption
# back, two donation photos (+ the food-donation caption back) in "What Did…",
# the team at the welcome sign in "Who Is…" (that caption kept). Guarded on
# its OWN fields: hero / hero caption / truck figure / sign photo not as
# follow-ups 1–2 left them → NOT-APPLIED (edited in admin); not a draft / no
# article → NOT-APPLIED; all exit 0, nothing written. Later deploys:
# ALREADY-APPLIED. Exit 1 only on a code/schema fault. MUST stay AFTER the
# title-captions step. Do NOT add `|| true`.
npx ts-node --project tsconfig.scripts.json -r tsconfig-paths/register \
  scripts/update-brief-207-event-photos.ts commit
# -- Brief 207 follow-up 4: remove the "[DRAFT QUOTE] " label (2026-10-13) --
# One time: adds "Version N — draft-quote label removed" (unpublished) and
# removes the label from the still-draft live row; the quote's words are
# unchanged. Label already gone everywhere → ALREADY-APPLIED; quote paragraph
# not as seeded → NOT-APPLIED (edited in admin); not a draft / no article →
# NOT-APPLIED; all exit 0, nothing written. Exit 1 only on a code/schema
# fault. Keep after the event-photos step. Do NOT add `|| true`.
npx ts-node --project tsconfig.scripts.json -r tsconfig-paths/register \
  scripts/update-brief-207-quote-label.ts commit
# -- Brief 214: Paws and Claws Evanston donation article, UNPUBLISHED (V2) --
# CREATE-ONCE: creates /knowledge-hub/evanston-animal-rescue-donation-paws-and-claws
# as a DRAFT (live row status 'draft' + tags + related + ONE unpublished
# "Version 1 — for review" version) with the one supplied hero photo, only if no
# article has that slug. The public URL keeps 404ing until Marketing clicks
# Publish; managers read it at /review/knowledge-hub/<slug> (the Brief 195 route).
# Every deploy after the first reports ALREADY-EXISTS and writes nothing.
# Tags: in-the-community + chicagoland + evanston; a missing evanston term is
# created Brief 187-style (under chicagoland, Show in Google off). Missing
# in-the-community / chicagoland, an evanston term that is NOT a chicagoland
# location, or no CMS user → NOT-APPLIED, exit 0, nothing written; missing
# Brief 190 columns → exit 1. A related pick that is missing or unpublished is
# skipped and reported. Never touches global_settings. A later RENAME must
# follow Brief 202 (CLAUDE.md gotcha 27). Do NOT add `|| true`.
npx ts-node --project tsconfig.scripts.json -r tsconfig-paths/register \
  scripts/seed-brief-214-paws-and-claws-evanston.ts commit
# Brief 226 (Marketing 2026-11-10): real overhead sewer reviews on
# /overhead-sewer-systems and the 19 /{city}/overhead-sewer-systems pages (the
# brief's 18 + Highland Park, added 2026-11-13): the 3 review items per page,
# plus the city H2 "Real Overhead Sewer System
# Reviews"; rating lines untouched). Data: data/brief-226-overhead-reviews.json.
# One new published version per page, the editor's own checks, read back. A page
# whose reviewers are not the brief's "remove" set was edited in /admin since:
# skipped and listed, nothing written. ALREADY-APPLIED from then on.
# DELIBERATELY BEFORE the Sewer v2 and City Pages snapshots below: the still-live
# build renders these fields from the row exactly as the new build does, so the
# snapshots already hold the new reviews and both live checks stay byte-
# identical across the swap. Exit 1 only when a write did not land. Do NOT add
# `|| true`.
npx ts-node --project tsconfig.scripts.json -r tsconfig-paths/register \
  scripts/update-brief-226-overhead-reviews.ts commit
# Brief 227: (1) the legacy /columbus-german-village row gets its unpublished
# "Pre-office archive (2026-11)" version (every column verbatim; the row itself
# is never written - it 301s to the new office page); (2) /columbus gets one new
# published version: the Stacy N review -> Brady Bendau, and its German Village
# community link -> /columbus-german-village-oh. A value edited in /admin since
# is left alone and listed. ALREADY-APPLIED from then on. BEFORE the City Pages
# snapshot below, for the same reason as Brief 226 above. Exit 1 only when a
# write did not land. Do NOT add `|| true`.
npx ts-node --project tsconfig.scripts.json -r tsconfig-paths/register \
  scripts/update-brief-227-german-village.ts commit
# -- Brief 204: the Sewer v2 pages (hub + 9 services) move onto the CMS ------
# 1. Snapshot what the STILL-LIVE build serves for the 10 sewer URLs, so the
#    health check can prove the new build renders them byte-identically from
#    their rows (scripts/check-sewer-v2-live.mjs --compare, deploy.yml).
#    Best-effort: an unreachable page is logged, never fatal.
node scripts/check-sewer-v2-live.mjs --snapshot --base=http://localhost:3000 --out=.sewer-v2-snapshot
# 2. Seed: copy src/lib/content/sewer-v2 into v2_content (+ meta columns) for
#    all 10 pages and the shared sections. Per page it writes ONLY when the row
#    has no v2 content yet ("already seeded, no change" otherwise - runs every
#    deploy, never overwrites a Marketing edit). The 5 existing rows' pre-v2
#    content is archived first as the unpublished version "Pre-v2 archive
#    (2026-10)"; the 5 missing rows are created WITHOUT touching status, and
#    every v2 version is published through publishDraft. MUST stay before the
#    build swap below: the new code 404s an unpublished row and the sitemap
#    lists these pages by published row (Brief 171 order). Exit 1 only when a
#    write it attempted did not land (code/schema fault); an editor-unpublished
#    page is reported, exit 0. Do NOT add `|| true`.
npx ts-node --project tsconfig.scripts.json -r tsconfig-paths/register \
  scripts/seed-sewer-v2-content.ts commit
# -- Brief 222: the Water Heater Cluster v1 (hub + 5 service pages) on the CMS --
# Copy src/lib/content/water-heater-v2 into v2_content (+ meta columns) for the
# 6 pages and the water-heater-shared sections, write-once per page ("already
# seeded, no change" once a row holds v2 content - never overwrites a Marketing
# edit). Existing rows (hub, tankless, commercial) are archived first as the
# unpublished version "Pre-v2 archive (2026-10)"; the 3 rows that never existed
# (water-heater-repair/-installation/-maintenance) are created WITHOUT touching
# status, and every version is published through publishDraft. MUST stay before
# the build swap: the new code 404s an unpublished row and the sitemap lists
# these pages by published row. The old build ignores v2_content. Exit 1 only
# when a write it attempted did not land. Do NOT add `|| true`.
npx ts-node --project tsconfig.scripts.json -r tsconfig-paths/register \
  scripts/seed-water-heater-v2-content.ts commit
# -- Brief 225: the Emergency Plumbing Hub v2 (/emergency-plumbing) on the CMS --
# Copy src/lib/content/emergency-v2/hub.ts into emergency_plumbing_page.v2_content
# (+ meta columns), write-once ("already seeded, no change" once the row holds v2
# content - never overwrites a Marketing edit). The row's pre-v2 content is
# archived first as the unpublished version "Pre-v2 archive (2026-11)", and the
# v2 version is published through publishDraft. Pre-swap: the old build ignores
# v2_content. Exit 1 only when a write it attempted did not land. Do NOT add
# `|| true`.
npx ts-node --project tsconfig.scripts.json -r tsconfig-paths/register \
  scripts/seed-emergency-v2-content.ts commit
# Brief 225 follow-up (Marketing 2026-11-03): the three reviewer names on
# /emergency-plumbing link to their Google reviews - one new published version
# (the seeded one stays in history). A reviewer renamed or re-linked in /admin
# since = nothing written (NOT-APPLIED). ALREADY-APPLIED from then on. Pre-swap:
# the build being replaced already renders a set link. Exit 1 only when the
# write did not land.
npx ts-node --project tsconfig.scripts.json -r tsconfig-paths/register \
  scripts/update-brief-225-review-links.ts commit
# -- Brief 212 (Tracks A/B): City Hubs + City Service Pages V2 move onto the CMS --
# 1. Snapshot what the STILL-LIVE build serves for the 10 city hubs + their
#    290 service pages (src/lib/city-batches.ts), BEFORE the seeds below write,
#    so the health check can prove the new build renders them byte-identically
#    from their rows (scripts/check-city-pages-live.mjs --compare, deploy.yml).
#    Best-effort: an unreachable page is logged, never fatal.
node scripts/check-city-pages-live.mjs --snapshot --base=http://localhost:3000 --out=.city-pages-snapshot
# -- UFD-01: the "Unclogs for Dogs" bar + Bathrooms card change the Tier 1 hubs and /services/sewer ON PURPOSE.
#    Declared (only where the live build and the new code disagree) so the two live checks below do not
#    fail a markup delta that is exactly what shipped. Never fatal. See the script's header.
npx ts-node --project tsconfig.scripts.json -r tsconfig-paths/register scripts/ufd-01-mark-expected-changes.ts || true
# 2. Seeds (write-once per page: a row that already holds hub / V2 content is
#    "already loaded, no change" - runs every deploy, never overwrites a
#    Marketing edit). Each existing row is archived first, every column
#    verbatim ("Pre-hub archive (2026-10)" / "Pre-V2 archive (2026-10)"); the
#    5 Batch 1 hubs are switched to the City Hub template (pre_hub_template =
#    their own current template); every version is published through
#    publishDraft. A MISSING city_service_pages row (production has none for
#    Columbus or Tinley Park, a few for Joliet) is CREATED with --create-missing
#    (Marketing, 2026-10-15): created and published in the same run, status
#    from the column default 'published' (verified on insert), every one
#    printed as CREATED. MUST stay before the
#    build swap (Brief 171). Exit 1 only when a write it attempted did not
#    land. Do NOT add `|| true`.
npx ts-node --project tsconfig.scripts.json -r tsconfig-paths/register \
  scripts/seed-city-hubs-content.ts commit
npx ts-node --project tsconfig.scripts.json -r tsconfig-paths/register \
  scripts/seed-city-services-v2-content.ts commit --create-missing
# 3. Brief 212 (Track D2): publish City Pages Batch 2 (Arlington Heights, Elgin,
#    McHenry, Algonquin, Geneva: 5 hubs + 145 service pages) from the
#    importer's validated output in data/city-batches/batch-2 (the MDs stay out
#    of this public repo). Every gate runs again; any failure writes NOTHING
#    (NOT-APPLIED, exit 0). Per page: archive (every column verbatim) -> City
#    Hub switch (hubs) -> "Version 1 - ..." -> publish. Missing service rows
#    (all 29 of Geneva's) are created and published in the same run
#    (Marketing, 2026-10-15). Write-once: a page that already holds new content
#    is "already loaded, no change", so later deploys leave edits alone. The
#    cities it publishes are written to .city-pages-snapshot/changed.txt, so
#    the CITY PAGES LIVE CHECK expects exactly those pages to change. Pre-swap
#    (Brief 171). Exit 1 only when a write did not land. Do NOT add `|| true`.
npx ts-node --project tsconfig.scripts.json -r tsconfig-paths/register \
  scripts/import-city-batch.ts --from-json data/city-batches/batch-2 --publish --create-missing \
  --changed-file .city-pages-snapshot/changed.txt
# 4. Brief 216 (Track A): the Batch 1-2 hub update - every hub's Google Business
#    Profile link (its new Plumber JSON-LD), the 5 Batch 2 hubs' own office
#    reviews and Naperville's rating line, as "Version 2 - Office reviews + GBP
#    schema (2026-10)" (data/city-batches/batch-1-2-updates.json). It PATCHES
#    the live hub content and refuses a hub whose replaced fields were edited
#    in /admin since (NOT-APPLIED, exit 0); later deploys report
#    ALREADY-APPLIED. Hubs whose visible copy changes go to changed.txt; a hub
#    that only gains the Plumber block is the live check's allowed JSON-LD
#    addition. Pre-swap (Brief 171). Exit 1 only when a write did not land.
#    Do NOT add `|| true`.
npx ts-node --project tsconfig.scripts.json -r tsconfig-paths/register \
  scripts/update-brief-216-hub-reviews-gbp.ts commit --changed-file .city-pages-snapshot/changed.txt
# 5. Brief 216 (Track D): publish City Pages Batch 3 (Mokena, Hinsdale, Skokie,
#    Lincoln Park, Elmhurst, Ravenswood, Evanston, Hanover Park: 8 hubs + 232
#    service pages) from data/city-batches/batch-3, exactly as step 3 does for
#    Batch 2: every gate re-runs, any failure writes NOTHING; per page archive
#    (every column verbatim) -> City Hub switch (Evanston: local-office,
#    Hanover Park: local-office-v3, the rest coverage-area) -> "Version 1 - ..."
#    -> publish. Missing service rows (Mokena's leak-repairs, plumbing-
#    maintenance, sewage-line-backup-services, video-camera-sewer-inspections)
#    are created and published in the same run, each printed as CREATED.
#    Write-once; the cities it publishes go to changed.txt. Pre-swap (Brief
#    171). Exit 1 only when a write did not land. Do NOT add `|| true`.
npx ts-node --project tsconfig.scripts.json -r tsconfig-paths/register \
  scripts/import-city-batch.ts --from-json data/city-batches/batch-3 --publish --create-missing --brief=216 \
  --changed-file .city-pages-snapshot/changed.txt
# 6. Brief 217 (Track B4): publish the Highland Park cluster (hub + 29 service
#    pages, the 19th City Hub cluster) from data/city-batches/highland-park -
#    the approved static package converted page for page (changes C1-C6 only).
#    Exactly as steps 3 and 5: every gate re-runs, any failure writes NOTHING;
#    per page archive (every column verbatim, so Restore brings the legacy
#    coverage-area page back) -> City Hub switch -> "Version 1 - ..." ->
#    publish; a missing service row is created and printed as CREATED.
#    Write-once; Highland Park goes to changed.txt. Pre-swap (Brief 171). Exit
#    1 only when a write did not land. Do NOT add `|| true`.
npx ts-node --project tsconfig.scripts.json -r tsconfig-paths/register \
  scripts/import-city-batch.ts --from-json data/city-batches/highland-park --publish --create-missing --brief=217 \
  --changed-file .city-pages-snapshot/changed.txt
# 6b. Brief 227 (Track B): publish the German Village OFFICE PAGE - the 20th
#    hub, /columbus-german-village-oh, hub ONLY (an office page has no service
#    pages; its links go to /columbus/{service}) - from data/city-batches/
#    german-village. Every gate re-runs; any failure writes NOTHING. A new slug,
#    so its city_pages row is CREATED by this run (--create-missing --publish,
#    printed as CREATED) -> archive -> City Hub switch -> "Version 1 - City
#    Hub" -> publish. Write-once; the slug goes to changed.txt. Pre-swap: the
#    still-live build does not know the slug (404) until the swap. Exit 1 only
#    when a write did not land. Do NOT add `|| true`.
npx ts-node --project tsconfig.scripts.json -r tsconfig-paths/register \
  scripts/import-city-batch.ts --from-json data/city-batches/german-village --publish --create-missing --brief=227 \
  --changed-file .city-pages-snapshot/changed.txt
# 6c. T-024: publish the Worthington OFFICE PAGE - the 21st hub, /worthington-oh,
#    hub ONLY on the Tier 1 v7 layout - from data/city-batches/worthington, exactly
#    like 6b (row CREATED by this run, write-once). Do NOT add `|| true`.
npx ts-node --project tsconfig.scripts.json -r tsconfig-paths/register \
  scripts/import-city-batch.ts --from-json data/city-batches/worthington --publish --create-missing --brief=24 \
  --changed-file .city-pages-snapshot/changed.txt
# 7. Brief 219 (Track B): the Northbrook office address "1945 Techny Road,
#    Suite 11" -> "#11" on the Northbrook hub and its 29 service pages (one new
#    published version per page, the editor's own checks; read back). Pages
#    that changed put `northbrook` in changed.txt, so the CITY PAGES LIVE CHECK
#    expects their markup to change. ALREADY-APPLIED from then on. Pre-swap.
#    Exit 1 only when a write did not land. Do NOT add `|| true`.
npx ts-node --project tsconfig.scripts.json -r tsconfig-paths/register \
  scripts/update-brief-219-northbrook-address.ts commit --changed-file .city-pages-snapshot/changed.txt
# Brief 219 (Track C2): seed every homepage field in `main_pages` home with
# TODAY'S LIVE values, BEFORE the swap. The build still serving ignores the
# new keys and overrides the hero in code, so nothing visible moves; the new
# build then renders the same page from the row. First run SETS the hero
# fields (the row held the hidden pre-v5 hero copy - backed up), everything
# else is fill-gaps-only. New published version + version bump. Idempotent.
# Exit 1 only for a code/schema fault (incl. "would render differently").
npx ts-node --project tsconfig.scripts.json -r tsconfig-paths/register scripts/seed-brief-219-home-content.ts commit
# Brief 219 (Track A3): repoint every DB reference to the old preventative /
# flood-control copies at the new files, no AWS console work: the new
# preventative.webp goes up through the editor's own upload path (new S3 key +
# cms_media row; falls back to the committed /images/preventative.webp if S3
# is unavailable), then live rows AND saved versions are repointed (backup
# table, version bump). Old S3 objects and media rows are never touched.
# Pre-swap: the old build renders whatever URL the row holds. Idempotent.
npx ts-node --project tsconfig.scripts.json -r tsconfig-paths/register \
  scripts/repoint-brief-219-images.ts commit --changed-file .city-pages-snapshot/changed.txt
# Brief 220 (Track C1): Homepage 2026 - a SECOND homepage record (main_pages
# row home-2026) plus the Live homepage switch (global_settings
# .homepage_active). Creates the switch as 'classic' ONLY when it is NULL and
# never writes it otherwise (a seed that reset it would roll the homepage back
# on every deploy). Backs up the Classic row (unchanged). First run only:
# uploads the 37 Homepage 2026 images as NEW S3 keys (editor upload path,
# identical uploads reused, never overwritten), gates on zero fallbacks, then
# publishes "Version 1 - Homepage 2026" via createDraft + publishDraft.
# ALREADY-APPLIED from then on. Pre-swap: the old build has no route for the
# row and never reads the switch, so `/` stays Classic. Exit 1 only for a
# code/schema/config fault (incl. the gate). Do NOT add `|| true`.
npx ts-node --project tsconfig.scripts.json -r tsconfig-paths/register scripts/seed-brief-220-home-2026.ts commit
# Brief 221 (B2): which Mainline GBP location each office's Google rating is
# read from (global_settings.office_mainline_locations, edited in
# /admin/global-settings). FILL-GAPS ONLY - an edited value is never
# overwritten - and it NEVER writes a rating: only sync-gbp-ratings.ts writes
# office_ratings (a seed that wrote numbers would roll the live ratings back on
# every deploy). Invisible to both builds, so pre-swap is fine. Idempotent.
npx ts-node --project tsconfig.scripts.json -r tsconfig-paths/register scripts/seed-brief-221-mainline-locations.ts commit
# Homepage copy fixes (Marketing 2026-11-03, items 1-11): one new published
# version of the Homepage 2026 record (grammar/phrasing fixes, "Areas We
# Serve", the Central Ohio card's own "Now serving 138 communities" line) and
# three office fixes in Global Settings, matched by slug (McHenry city,
# Algonquin #200F, Hinsdale #216A - homepage office list + footer). Each fix
# replaces its exact old text only; one edited in /admin since is skipped and
# listed. Offices backed up first; everything read back. Pre-swap is fine:
# the old build renders the same strings and ignores the new key.
# ALREADY-APPLIED from then on. Exit 1 only when a write did not land.
npx ts-node --project tsconfig.scripts.json -r tsconfig-paths/register scripts/update-2026-11-homepage-copy-fixes.ts commit
# Office addresses as on each office's Google Business Profile (Marketing
# 2026-11-03, item 12): Global Settings streets/ZIPs (footer, homepage list,
# locator, schema graph) matched by slug, backed up first, and the old street
# string -> the Google one on each City Hub + its City Service V2 pages (one new
# published version per page, the editor's own checks, read back). Cities that
# changed go to changed.txt, so the CITY PAGES LIVE CHECK expects them to
# change. A value edited in /admin since is skipped and listed. Pre-swap is
# fine: both builds render these strings as stored. ALREADY-APPLIED from then
# on. Exit 1 only when a write did not land. Do NOT add `|| true`.
npx ts-node --project tsconfig.scripts.json -r tsconfig-paths/register \
  scripts/update-2026-11-office-addresses-gbp.ts commit --changed-file .city-pages-snapshot/changed.txt
# Brief 229 - City Pruning Phase 1 Pilot (CMS side; the 111 redirects + 1,073 noindex pages ship in
# code, src/lib/city-pruning/phase1.ts). NEW rows next to the legacy ones, never
# a rename (the Brief 202 old-slug seed trap - every seed above keys on the
# legacy slugs and keeps reporting ALREADY-*): /mokena-il /tinley-park-il
# /skokie-il City Hubs (Tier 1 v7) copied from the legacy hubs' published
# content + their 99 service pages, the Joliet + Columbus Nov 2026 copy (one new
# published version each), and the 7 Tier 3 town rows (template 'tier3-town').
# PRE-SWAP on purpose: the new build 301s /mokena -> /mokena-il the moment it
# goes live, so the rows must already exist (the old build ignores them - its
# registry has no -il slugs). Joliet/Columbus + the 3 new hubs go to changed.txt
# so the CITY PAGES LIVE CHECK expects them to change. ALREADY-APPLIED from then
# on. Exit 1 only when a write did not land. Do NOT add `|| true`. MUST stay
# before verify-sitemap-queries.ts below (it asserts every registry slug - the
# 10 new pilot slugs included - has a city_pages row).
npx ts-node --project tsconfig.scripts.json -r tsconfig-paths/register \
  scripts/city-pruning/apply-phase1-pilot.ts commit --changed-file .city-pages-snapshot/changed.txt
# T-024: the links to /worthington-oh from /columbus (communities line) and
# /columbus-german-village-oh (one FAQ sentence): one new published version each,
# only while the text is still the expected one. AFTER the pilot step above (it
# publishes /columbus too). ALREADY-APPLIED from then on. Exit 1 only when a
# write did not land. Do NOT add `|| true`.
npx ts-node --project tsconfig.scripts.json -r tsconfig-paths/register \
  scripts/update-t024-worthington-links.ts commit --changed-file .city-pages-snapshot/changed.txt
# Brief 147 (Track D) + Brief 158 (Track C): validate the database against
# what the checked-in code assumes, BEFORE the swap below.
#  - every sitemap <lastmod> source query runs against the real schema.
#    `safeQuery` swallows these at runtime by design, so a wrong column
#    name (city_pages.slug -> city_slug) shipped 248 city URLs with no
#    freshness signal for weeks with nothing but one server log line.
#  - every CITY_REGISTRY slug has a `city_pages` row. Without one, the
#    page is live and indexed and Marketing cannot edit a word of it -
#    the editor shows "No CMS content found" and its save path is
#    UPDATE-only, so it cannot create the row itself. That is how
#    Columbus shipped (Brief 157).
# Exits non-zero on either - a condition no deploy should carry - and
# exits 0 with a banner if the DB is simply unreachable.
# ORDER MATTERS: this runs AFTER the seed/backfill scripts above so the
# coverage assertion sees the state this deploy actually produced. Move it
# back above them and the deploy that creates a missing row aborts before
# creating it. It is still pre-swap, so a failure here leaves the previous
# build serving - nothing goes down.
npx ts-node --project tsconfig.scripts.json -r tsconfig-paths/register scripts/verify-sitemap-queries.ts
# Brief 147 (Track A): print every DB script's verdict together. A
# `NOT-APPLIED` line here is the signal the Brief 146 release had no way
# to show - those scripts exit 0 when a guard trips ON PURPOSE (a non-zero
# exit would abort the swap below and take the site down over a content
# question), so silence never meant success. Read this block after a deploy.
echo ''
echo '===================== DB SCRIPT VERDICTS ====================='
if [ -f "$JBP_DEPLOY_VERDICTS" ]; then
  cat "$JBP_DEPLOY_VERDICTS"
  if grep -q 'NOT-APPLIED' "$JBP_DEPLOY_VERDICTS"; then
    echo ''
    echo 'NOTE: at least one script did NOT apply (see the lines above and'
    echo 'its own !!!! banner earlier in this log). This does not fail the'
    echo 'deploy - but it means a data change you expected did not happen.'
  fi
else
  echo '(no verdict file - no retrofitted script ran)'
fi
echo '=============================================================='
echo ''
# Swap the finished build into place - two renames, milliseconds of
# exposure instead of minutes. Then union the OLD build's static chunks
# into the new dir: filenames are content-hashed (never collide), and
# browsers holding pages rendered by the old process keep resolving
# their CSS/JS during the pm2 restart window instead of 404ing.
if [ -d .next ]; then mv .next .next-prev; fi
mv .next-build .next
if [ -d .next-prev/static ]; then cp -an .next-prev/static/. .next/static/ || true; fi
# `pm2 restart jblanton` silently no-ops if pm2 has never registered an
# app under that name - discovered 2026-07-28 when `pm2 list` on staging
# returned zero processes despite the site being up (it was running as a
# bare `next start`, started outside pm2, with nothing supervising it or
# restarting it on deploy). `startOrReload` against the checked-in
# ecosystem file registers the app the first time and reloads it on every
# deploy after that, so this step can never again quietly fail to apply
# new code. See ecosystem.config.js for the process definition.
# Brief 151: `startOrReload --update-env` provably did NOT push a
# changed .env.local into the running process — after the Brief 150
# secret rotation the live app kept validating sessions with the
# OLD CMS_SESSION_SECRET straight through a deploy (Brief 150 §7).
# pm2 re-injects its saved env snapshot at exec time and Next's env
# loader never overrides an already-set process var, so a stale
# snapshot silently defeats every .env.local change. The pattern
# proven on the live box is a hard restart with --update-env from a
# shell that has the new env loaded. Downtime is unchanged: the app
# runs in fork mode (ecosystem.config.js), where pm2's "reload" was
# a stop-then-start anyway. startOrRestart still registers the app
# on a first-ever deploy, same as startOrReload did.
#
# Re-source the env files IMMEDIATELY before the restart so this
# shell provably holds what .env.local holds right now — never rely
# on the sourcing further up this script surviving future edits.
for envfile in .env .env.production .env.local; do
  if [ -f "$envfile" ]; then set -a; . "./$envfile"; set +a; fi
done
pm2 startOrRestart ecosystem.config.js --update-env
# Refresh pm2's saved snapshot so a box reboot resurrects the
# process with the env it is running NOW — without this, the stale
# pre-rotation snapshot comes back on the next reboot.
pm2 save
rm -rf .next-prev
# Brief 222 (Track D3): /residential-water-heater now 301s to the hub, so its
# sub_service_pages row is unpublished ONCE (kept, not deleted; a later
# re-publish in /admin is never undone - changelog marker). POST-swap on
# purpose: before the swap the old build still served that URL from the row.
# Exit 1 only when the unpublish it attempted did not land.
npx ts-node --project tsconfig.scripts.json -r tsconfig-paths/register \
  scripts/seed-water-heater-v2-content.ts commit --retire-residential
# Brief 218 (Track A): the homepage's locked SEO title + meta description into
# the `main_pages` row `home` (the Brief 149 backfill stored the OLD copy there,
# and a non-blank CMS field beats the page's STATIC_META). POST-swap on
# purpose: the old build composes no brand suffix on `/`, so writing the new
# title before the swap would briefly serve it unbranded. Replaces a field only
# while it is blank or still the old value; an /admin edit trips the guard
# (NOT-APPLIED, nothing written). Idempotent - ALREADY-APPLIED from then on.
# Exit 1 only for a code/schema fault (the new build is already serving).
npx ts-node --project tsconfig.scripts.json -r tsconfig-paths/register scripts/update-brief-218-home-meta.ts commit
# Brief 229 (Marketing review 2026-11-19): every PUBLISHED Knowledge Hub article
# that still names the Columbus office "W./West Goodale" gets one published
# version with the Google-profile address ("1387 Goodale Blvd") - through
# createDraft + publishDraft in one transaction; a newer unpublished version
# or a live row/version fork leaves that article alone (fix it in /admin).
# POST-swap on purpose: only the new build keeps a seed-published article's
# datePublished when it is republished (the old build would show today's date
# until the swap). ALREADY-APPLIED from then on. Exit 1 only for a code fault.
npx ts-node --project tsconfig.scripts.json -r tsconfig-paths/register scripts/update-brief-229-columbus-address-articles.ts commit
# T-024: the older-homes article links its Worthington section to /worthington-oh
# (one published version, no word changes). POST-swap, like the step above.
# ALREADY-APPLIED from then on. Exit 1 only for a code fault.
npx ts-node --project tsconfig.scripts.json -r tsconfig-paths/register scripts/update-t024-worthington-article-link.ts commit
# Brief 221: the Mainline ratings endpoint's URL + token arrive from GitHub
# repo secrets (deploy.yml `envs:`) and are written into .env.local, where the
# sync below and its daily cron read them. An unset secret arrives empty and
# leaves .env.local exactly as it is - so removing a secret never blanks the
# box. Values are never echoed (the repo is PUBLIC); only the length is.
gbp_env_set() {
  local key="$1" val="$2"
  if [ -z "$val" ]; then echo "MAINLINE ENV: $key not set in GitHub secrets - .env.local left as is"; return 0; fi
  case "$val" in *$'\n'*|*$'\r'*) echo "MAINLINE ENV: $key contains a line break - NOT written"; return 0;; esac
  touch .env.local
  { grep -v "^${key}=" .env.local || true; } > .env.local.gbp-tmp
  printf '%s=%s\n' "$key" "$val" >> .env.local.gbp-tmp
  cat .env.local.gbp-tmp > .env.local
  rm -f .env.local.gbp-tmp
  echo "MAINLINE ENV: $key written to .env.local (length ${#val})"
}
# The URL is not a secret: it defaults to Mainline's endpoint, so only the token needs a repo secret.
gbp_env_set MAINLINE_GBP_RATINGS_URL "${MAINLINE_GBP_RATINGS_URL:-https://mainline.jblantonplumbing.com/api/public/gbp-ratings}"
gbp_env_set MAINLINE_GBP_RATINGS_TOKEN "${MAINLINE_GBP_RATINGS_TOKEN:-}"
# Brief 221 STARTING LOAD (Marketing 2026-10-28, until Mainline's endpoint
# exists): the /admin/gbp numbers of 2026-10-28, written ONLY for an office
# whose office_ratings row has no numbers yet - never over a synced value, so
# it can't roll anything back. A no-op (ALREADY-APPLIED) once every office has
# numbers; the real sync below replaces them as soon as it is configured.
npx ts-node --project tsconfig.scripts.json -r tsconfig-paths/register \
  scripts/sync-gbp-ratings.ts --bootstrap-from-file=data/gbp-ratings/bootstrap-2026-10-28.json
# Brief 221 (B3): refresh office_ratings from Mainline's GBP page once per
# deploy (the daily cron below does it every day). Default is SYNC, on purpose
# (a data refresh, not a content port). Mainline down, a wrong token or a
# rejected number keeps the last good numbers and exits 0; NOT CONFIGURED
# (MAINLINE_GBP_RATINGS_URL / _TOKEN missing from .env.local) writes nothing
# and exits 0. Exit 1 only for a code/schema fault. POST-swap: only the new
# build reads the table. Cities whose shown numbers change go to changed.txt,
# so the CITY PAGES LIVE CHECK expects them to differ from the snapshot.
npx ts-node --project tsconfig.scripts.json -r tsconfig-paths/register \
  scripts/sync-gbp-ratings.ts --changed-file=.city-pages-snapshot/changed.txt
# Brief 221 (D2): the review numbers on the 19 City Hubs, their 551 City
# Service V2 pages and Homepage 2026 move onto the live-rating tokens - one new
# published version per page, the previous one kept; a page whose rating copy
# was edited in /admin since is SKIPPED and listed. POST-swap ONLY: the build
# being replaced doesn't know the tokens and would print them raw. Changed
# cities go to changed.txt so the CITY PAGES LIVE CHECK expects them to change.
# ALREADY-APPLIED from then on. Exit 1 only when a write did not land.
npx ts-node --project tsconfig.scripts.json -r tsconfig-paths/register \
  scripts/update-brief-221-rating-tokens.ts commit --changed-file .city-pages-snapshot/changed.txt
# Brief 232 (Google Ads landing page QC): one new published version per page,
# labelled "Version N - Ads QC fixes (Brief 232)", the previous one kept:
#   - the stray " Plumber" at the end of 6 top-level service H1s;
#   - the 21.7 MB manplumber.webp repointed to /images/manplumber-1600.webp;
#   - every legacy city service page whose media slot holds a WordPress
#     `vid_XXXXXXXXXXX` stores the youtube-nocookie embed URL instead;
#   - the Sewer v2 hub + shared rail "4.8" ratings -> {{company_rating}}.
# A page whose field was edited in /admin since is SKIPPED and listed. POST-swap
# ONLY: the old build would print the Sewer token raw and render the embed URL
# as an <img>. Publishing the Sewer hub changes all 10 sewer pages, so they go
# to the SEWER V2 LIVE CHECK's changed.txt. ALREADY-APPLIED from then on.
# Exit 1 only when a write did not land.
npx ts-node --project tsconfig.scripts.json -r tsconfig-paths/register \
  scripts/update-brief-232-ads-qc-fixes.ts commit --sewer-changed-file .sewer-v2-snapshot/changed.txt
# Brief 233 (Track B): the 9 "In the Community" Knowledge Hub posts move to
# the E2 template - one new version each, "Version N - In the Community E2
# (Brief 233)", the previous one kept (republishing it in /admin is the
# rollback). A published post gets a PUBLISHED version; a post that is not
# published (the Highland Park draft) gets an UNPUBLISHED one and is never
# published here. Only `template` (and the legacy company-news slug in its
# tags) changes. A newer unpublished version or a live row/version fork leaves
# that post alone (fix it in /admin). POST-swap ONLY: the build being replaced
# has no E2 template and would render these posts as plain V1 articles.
# ALREADY-APPLIED from then on. Exit 1 only for a code fault.
npx ts-node --project tsconfig.scripts.json -r tsconfig-paths/register scripts/migrate-brief-233-in-the-community-e2.ts commit
# T-002 (Knowledge Hub phase B): publishes the 3 Seasonal guides on the P2
# template (Pipe Insulation 101 new; the Cold Snap and "5 Signs" posts
# REPLACED in their URLs) and the 4 Straight Answers watch pages, from
# scripts/data/t-002-phase-b.json - Marketing asked for them live with the
# deploy, not as drafts. One "Version N - Phase B (T-002)" each; earlier
# versions stay in history (republishing one in /admin is the rollback).
# Also switches "Show in Google" on for the Seasonal and Straight Answers
# topics, only in the run that publishes. POST-swap ONLY (the build being
# replaced lacks the watch-page changes). ALREADY-APPLIED from then on, so
# later edits in /admin are never overwritten. Exit 1 only for a code fault.
npx ts-node --project tsconfig.scripts.json -r tsconfig-paths/register scripts/publish-t-002-phase-b.ts commit
# SA T-001 (Straight Answers scheduled launches): publishes the NEW watch pages
# in scripts/data/sa-t-001.json with their FUTURE upload_date (Chicago). The
# site's release filter keeps each one off every public view (404, hub,
# topics, More Straight Answers, sitemap) until that time - no deploy at
# launch. POST-swap ONLY (the build being replaced has no release filter, so
# it would show them early). Per-slug guard: ALREADY-APPLIED for good, a taken
# slug is never touched. Exit 1 only for a code fault.
npx ts-node --project tsconfig.scripts.json -r tsconfig-paths/register scripts/publish-sa-t-001.ts commit
# Brief 221 (B3): the DAILY sync - one crontab line for this user, replaced
# (never duplicated) on every deploy, tagged jbp-gbp-ratings-sync. 14:30 UTC is
# after Mainline's own morning GBP sync. It carries this shell's PATH so cron
# finds the same node/npx. Never fails the deploy (the new build is already
# serving): a box without crontab prints how to install it by hand.
GBP_CRON="30 14 * * * cd $(pwd) && PATH=$PATH bash scripts/sync-gbp-ratings-cron.sh # jbp-gbp-ratings-sync"
if command -v crontab >/dev/null 2>&1; then { { crontab -l 2>/dev/null || true; } | { grep -v 'jbp-gbp-ratings-sync' || true; }; echo "$GBP_CRON"; } | crontab - && echo 'GBP-RATINGS CRON: daily sync installed (14:30 UTC, log ~/gbp-ratings-sync.log)' || echo 'GBP-RATINGS CRON: NOT installed - crontab refused the write; install it by hand (Brief 221 report)'; fi
if ! command -v crontab >/dev/null 2>&1; then echo 'GBP-RATINGS CRON: NOT installed - no crontab on this box; install a daily timer for scripts/sync-gbp-ratings-cron.sh by hand (Brief 221 report)'; fi
# Brief 151: prove the restart delivered .env.local to the process.
# Reads the live process environ and compares each sensitive var
# against the file. ⚠️ This repo is PUBLIC and these logs are
# world-readable: print var NAMES and MATCH/MISMATCH only, NEVER a
# value (same rule as the Brief 150 verify-secret phase this is
# lifted from). The sleep gives npm time to spawn the actual
# next-server child whose environ we read.
#
# ⚠️ SHAPE WARNING: this step runs with script_stop: true, which
# makes the transport insert an exit-code check AFTER EVERY LINE
# (drone-ssh scriptCommands). A multi-line `else` branch reached
# via a failed test is fatal: the injected check is the first
# statement of the branch and sees the test's $? of 1 — the exact
# mechanism that killed the health-check step for seven deploys
# (Brief 150 §8). So everything below keeps condition fallbacks on
# ONE line (atomic to the transport) and uses no multi-line `else`.
sleep 8
APP_PID=$(pgrep -f 'next-server' | head -1)
if [ -z "$APP_PID" ]; then APP_PID=$(pgrep -fo 'next start' | head -1); fi
echo ''
echo '================== PM2 ENV VERIFICATION =================='
ENV_MISMATCH=0
if [ -z "$APP_PID" ]; then echo 'ENV-VERIFY: SKIPPED - could not locate the next-server process. Not failing the deploy on a pgrep pattern - the health-check step below still gates on the site serving; if it is green, fix the pgrep patterns here.'; fi
if [ -n "$APP_PID" ]; then
  for var in CMS_SESSION_SECRET DATABASE_URL; do
    FILE_VAL=$(grep -E "^${var}=" .env.local | head -1 | cut -d= -f2-)
    PROC_VAL=$(sudo cat "/proc/${APP_PID}/environ" | tr '\0' '\n' | grep -E "^${var}=" | head -1 | cut -d= -f2-)
    # "Not in the exec env at all" counts as MATCH: it means the pm2
    # snapshot no longer carries the var, so Next reads it from
    # .env.local at boot - which is by definition the current value.
    VERDICT=''
    if [ -z "$FILE_VAL" ]; then VERDICT='not set in .env.local, skipped'; elif [ -z "$PROC_VAL" ]; then VERDICT='MATCH (not in exec env; process loads it from .env.local directly)'; elif [ "$FILE_VAL" = "$PROC_VAL" ]; then VERDICT='MATCH'; fi
    if [ -z "$VERDICT" ]; then VERDICT='MISMATCH (process is running a STALE value)'; ENV_MISMATCH=1; fi
    echo "ENV-VERIFY: ${var} - ${VERDICT}"
  done
fi
if [ "$ENV_MISMATCH" -eq 1 ]; then
  echo ''
  echo 'pm2 env verification FAILED: the restart did not deliver .env.local'
  echo 'to the process. The new BUILD is already serving - this red step'
  echo 'means at least one var named above is stale in the live process.'
  echo 'Fix on-box: load .env.local into a shell (set -a; . ./.env.local;'
  echo 'set +a) then: pm2 restart jblanton --update-env && pm2 save'
  exit 1
fi
echo '=========================================================='
