# Assumptions, boundaries and model cards

## Flight Lab
- Data mode: **illustrative itinerary scenario**, not connected to a trained flight-route model.
- Inputs: chosen geographic airports (for line placement), significant-delay probability per leg, exponential additional significant-delay severity, additive carryover sensitivity, connection buffer and hypothetical passenger cost coefficients.
- Generator: deterministic seeded pseudorandom stream, configurable N=1k/5k/10k. Each leg draws significant delay with probability `p + carryover` if previous leg was significantly delayed, then samples an exponential severity above a 15-minute floor. Non-significant legs receive 0–14.99 illustrative minutes. Subsequent arrival delay incorporates the prior delay exceeding the chosen buffer. Connection miss means the leg's previous calculated arrival delay exceeded user-specified buffer. Cost = sum of delay minutes × hourly value + rebooking assumption upon connection miss.
- The algorithm is **not a physical aviation operations model**. It does not account for pilot hours, airline-specific schedules, queueing, cancellation, passenger rights, connecting flight hold policies or observed route-specific probability distributions.
- Percentiles: empirical linear interpolation of sorted simulated totals. Mean, median, P90, P95, missed-connection rate and hypothetical costs are recalculated on every run. Results display after the animated route reaches its destination, except for reduced-motion settings.
- The 14.50% / 48.11% Notebook 06 transition rates are shown **only in the separate propagation-research tab**, not applied as itinerary probabilities.
- No real-time connection or Databricks credential is required.

## Model comparison
- Baseline and Weather show historically verified out-of-time classification metrics from Notebook 05 on the same 44,687-flight test set.
- Weather-based results use observed historical weather; prospective availability at decision time has not been established.
- Regression of exact departure-delay minutes had weak R² in exploratory tests; avoid claiming exact minute-by-minute predictions.

## Irrigation Lab
- Data mode: **illustrative deterministic teaching rule**, not the Kaggle target prediction.
- Rule: 57×(1−soil_moisture/100) + 20×(1−rainfall/50) + 14×clamp((temperature−14)/28) + crop-stage weight (3/9/1) + soil-type weight (7/0/−4), clamped to [0,100].
- The weights are arbitrary presentation assumptions. This index is not calibrated to crop yield, evapotranspiration, liters, irrigation millimeters or a learned class probability.
- The field illustration responds to controls but is not a physics-based soil simulation.

## FRAME
- Canvas viewer renders a parametrically projected 3D *concept object*; rotation, zoom, finishes, cartridge selection, local photo preview and layer separation are functional in the browser.
- The gallery is a **browser spatial scene with navigable works**, not confirmed headset VR or WebXR; there is no "Enter headset VR" button falsely claiming support.
- Geometry is based on technical memo dimensions but is not a production-grade CAD/CAM model. Mechanical/structural, accessibility, AR and real VR device tests are pending.
- Local photo uses `URL.createObjectURL` in current session only; no upload to server or persistent storage.

## GAP × CBX and Energy
- Generic EV/EBITDA equation and an indexed four-year sensitivity model use **hypothetical inputs only**. Not a published valuation, offer terms, audited forecast or investment advice.
- The energy model treats revenue base year=100, independent operating cost-growth assumptions and simple indexed CAPEX proxy. Tax, working capital, financing, cash flows and actual company data are omitted.

## Process Mapping & Talent Analytics
- Proposed recruitment filter sequence, candidate status, RACI and performance 9-box are workflow examples. No real employment record, AI production ranking, psychometric score or HR automation is exposed.

## Privacy and data safety
- Contact is an authorized public-facing email. No phone number, private work screen, credentials or downloadable unsanitized CV in repository.
- Apps run without data transfer from user-uploaded FRAME images. Browser reload removes preview.
