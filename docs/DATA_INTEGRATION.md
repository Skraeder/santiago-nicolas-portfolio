# Optional validated data integration (not shipped as live data)

This portfolio is intentionally offline and usable without Databricks or commercial map APIs. To enable factual route-level estimates later:

1. Export **aggregated** outcomes from a reproducible Gold query rather than exposing raw individual user or driver records.
2. Preserve the subgroup and period used: year, IATA origin/destination, airline, sample size, delay≥15 count, delay-minute empirical percentiles and weather-availability policy.
3. Ensure each route has adequate support; suppress unsupported routes instead of backfilling with global rates.
4. Preserve the model artifact version and the decision-time data availability for genuine inference. Never compare observed future weather to a decision-time schedule-only forecast without clearly marking retrospective results.
5. Store reviewed JSON under `data/validated-flight-routes.json` with provenance metadata, and create an adapter in `lib/` mapping the route to empirical CDFs. The default simulator must remain visibly illustrative until verification passes.
6. Run tests covering missing routes, zero denominators, inconsistent split labels, bad coordinates, and model drift before enabling results.

Reference airport positions can be validated against public-domain OurAirports data at `https://ourairports.com/data/` (geo reference only, not delay statistics). The current `data/airports.ts` list is approximate manually entered positioning and should not be used as a navigational reference.
