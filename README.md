# PokéPulse v0.07
Unofficial Pokémon GO companion. Schedule: lily dex / GO Calendar. Extended details: Leak Duck API (Leek Duck). Pokémon species and main-series stats: PokéAPI. Event details are matched by article URL and date; missing details are not inferred. Bookmarks and collection are local. Calendar export includes a configurable reminder; notification delivery depends on the calendar app. Pokémon IP belongs to its owners.

## v0.07 · 17 December 2026
The Stardust Planner includes a level finder, optional on-device English appraisal scanning, projected CP and quick level targets. Check the suggested cost type before saving. Live cards show progress and highlight events ending soon. See https://pokepulse.org/updates/ for release notes.

## v0.3 · 15 December 2026

- Device or manual time zone, daylight saving, and 12/24-hour clocks. Local schedules use wall time. Matched global events use absolute timestamps.
- Live dashboard, next major event (curated categories), next Community Day and official announcement links. GitHub Actions checks the official news index every six hours. Existing tabs check for new data every 30 minutes.
- Hand-checked January Treecko and Charcadet guides, Clone Raid Day windows and perfect wild CP charts for both January guides using PoGoAPI GO stats and level multipliers. Detailed guides require editorial updates.
- Retains v0.2.2 browser storage keys, collection, bookmarks, calendar downloads, Pokédex and Christmas theme. To roll back, restore index.html and sw.js from 427a811c9bd6dd10e914c528986db407de326418 and disable the news workflow.

## v0.4 · 16 December 2026

- Shundo Hunter supports searchable GO forms, saved targets, perfect CP by encounter and normal-form artwork comparisons. Stats, level multipliers, types, weather, type effectiveness and moves come from PoGoAPI. Encounter values use standard full level caps. Art or stats alone do not establish availability.
- Raid Hub uses dated calendar entries and matched Leek Duck guides. Counter suggestions use base Attack, same-type moves and boss weaknesses. They are not simulated rankings. Mega Skarmory uses its Steel/Flying typing when the mega feed lacks it.
- Monthly calendar with filtered bookmarks, overlaps, watched events, start/end and news alerts, plus 15/30/60/1440 minute calendar alarms. Alerts require the app running. Background push is not included.
- Trainer profile, team colours, light and seasonal themes, automatic guide summaries, data correction links, local JSON backup/restore and capped artwork caching. Phone users can find Settings, Pokédex, News and Collection under More.
- Rollback by restoring index.html, sw.js and README.md from 50f7cc1a1492db47669293959471648cefc92b89. Existing v0.3 storage keys are retained.

## v0.5 · 16 December 2026

- Volt branding across the header, launch screen, favicon and installation icons. Seasonal mode decorates the header by month.
- Shundo Hunter follows matched active event targets, preserves manual selections and offers event filters, countdowns and source-based shiny indicators. Schedules describe listed events and do not guarantee local availability.
- Stardust Planner stores a manually entered balance, savings goal and upgrade plans on this device. Power-up costs use the standard half-level table from PoGoAPI. Eternatus is excluded. The catch calculator defaults to a base of 100. Set special species rewards manually. Automatic bonuses require an unambiguous general catch multiplier from a matched active listing. Estimates assume unchanged conditions.
- Backups include planner data and accept v0.4 exports. Restore the v0.4 files from 4999aac06360ee3e807b55c0106e6dcbbd7146a9 for rollback.

## v0.6 · 16 December 2026

- The wider desktop layout activates at 1200 CSS pixels with a fine pointer and hover. It adds three-column event cards, mouse controls for carousels and side-by-side Shundo Hunter and Stardust tools. Phone and touch-tablet navigation stays unchanged.
- [Legal & Information](https://pokepulse.org/#info) in Settings covers device storage, network requests, terms, sources, attribution and public GitHub reporting. Avoid adding private details to public reports.
- Duplicate requests now share one operation. Failed reads retry once on transient errors, fall back to cached data where available and refresh when connectivity returns. The installed web app keeps its core files and up to 50 cached artwork requests. Offline availability depends on prior successful loading and device storage.
- Less background work while hidden, grouped dashboard redraws and deferred artwork decoding. Personal data and backup formats remain compatible with v0.5.
- Rollback by restoring index.html, sw.js and README.md from backup/pre-v0.6 at 7a2d83d3c08959e4afddcbcfba9b9084429d5e87. Leave news.json intact so newer announcements are preserved.
