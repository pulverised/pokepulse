# PokéPulse v0.4
Unofficial Pokémon GO companion. Schedule: lily dex / GO Calendar. Extended details: Leak Duck API (Leek Duck). Pokémon species and main-series stats: PokéAPI. Event details are matched by article URL and date; missing details are not inferred. Bookmarks and collection are local. Calendar export includes a configurable reminder; notification delivery depends on the calendar app. Pokémon IP belongs to its owners.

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
