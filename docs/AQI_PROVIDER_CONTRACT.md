# AQI provider boundary

The app and API currently use an illustrative fixture: Delhi, India; index 285; CPCB category Poor; no observation timestamp; isLive=false. It is never represented as current air data.

A future provider belongs behind apps/api/aqi-provider.mjs. Keep source credentials on the server. Do not put upstream tokens in the mobile app, expose a provider endpoint directly to the browser, scrape undocumented pages, or label cached data as current.

Before returning any provider reading:

- Use a documented source you are authorized to access and follow its terms and attribution rules.
- Record the source name and station identifier, pollutant names and units, observation time with timezone, and validation/provisional status.
- Validate that the index is a finite number in the expected India AQI range. Validate pollutant fields and units separately.
- Preserve the source timestamp. If a reading is stale, missing, or the provider is unavailable, report unavailable or stale data instead of silently substituting a current-looking value.
- Follow the source methodology for the overall AQI. CPCB's method requires sufficient pollutant and time coverage; do not recalculate a composite index from an arbitrary subset.
- Keep the demo badge until the server confirms that a real provider is connected and validated.

The CPCB notes that real-time AQI is received directly from analysers without scrutiny and can be disrupted by sensor, power, maintenance, or transmission issues. Treat provenance, freshness, and status as part of the data, not optional display text.

