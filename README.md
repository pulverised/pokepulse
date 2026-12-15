# PokéPulse v0.2
Unofficial Pokémon GO companion. Schedule: lily dex / GO Calendar. Extended details: Leak Duck API (Leek Duck). Pokémon species and main-series stats: PokéAPI. Event details are matched by article URL and date; missing details are not inferred. Bookmarks and collection are local. Calendar export includes a suggested 30-minute reminder; notification delivery depends on the calendar app. Pokémon IP belongs to its owners.

## v0.3 · 15 December 2026

- Device or manual time zone, daylight saving, and 12/24-hour clocks. Local schedules use wall time. Matched global events use absolute timestamps.
- Live dashboard, next major event (curated categories), next Community Day and official announcement links. GitHub Actions checks the official news index every six hours. Existing tabs check for new data every 30 minutes.
- Hand-checked January Treecko and Charcadet guides, Clone Raid Day windows and perfect wild CP charts for both January guides using PoGoAPI GO stats and level multipliers. Detailed guides require editorial updates.
- Retains v0.2.2 browser storage keys, collection, bookmarks, calendar downloads, Pokédex and Christmas theme. To roll back, restore index.html and sw.js from 427a811c9bd6dd10e914c528986db407de326418 and disable the news workflow.
