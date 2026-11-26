# Content provenance and credits

This file identifies sources for numerical and biographical statements. Private/unpublished course files are **not** bundled into a public portfolio repository by default.

| Claim in site | Source / evidence basis | Caveat |
|---|---|---|
| 8,655,359 flights, 2024–2025, 30 chosen origin airports | Flight Delay Databricks Gold and notebook 05/06 metadata; team repo: https://github.com/GUEVARA21/flight-delay-bigdata | Analytical subset, not all U.S. flights |
| 1,959,157 delayed ≥15 min and 22.64% | Gold aggregate in Flight Delay course notebooks | Denominator 8,655,359; no causality |
| XGBoost baseline ROC 0.6758 / PR 0.3512, weather ROC 0.6917 / PR 0.3808 | Notebook 05 `part3_model_metrics`; 44,687-flight test set | Retrospective weather; not live forecast |
| Precision 0.3294 / 0.3553, recall 0.5811 / 0.5519, confusion matrix and thresholds | Notebook 05 `part3_model_metrics`, `part3_test_predictions` | Thresholds baseline 0.17 / weather 0.18 |
| 4,422,412 plausible aircraft pairs, 14.50% / 48.11% | Notebook 06 `part3_rotation_transitions` | Descriptive association; not causal or complete rotations |
| Exploratory duration regression R² near 0.02 | Notebook 09 experimental analysis / prior model exploration | Do not market as validated individual delay-duration predictor |
| Approx. 630,000 records, 20 predictors, 3 classes in Irrigation Need | `Proyecto_Kaggle_Avance1_Presentacion(1).pptx`, Kaggle Playground Series S6E4 coursework | First milestone EDA/preparation only; no verified final score |
| FRAME 360×460×24 mm, three cartridges, 17 groups of parts | `FRAME_Memoria_Tecnica(1).docx`, September 2026 | Concept/design only; no verified fabrication, headset VR or AR |
| Academic four-year energy scenario project | `Resume_Nicolas_Roldan_Schroeder.pdf` | Financial numbers on this site are normalized teaching assumptions |
| GAP × CBX independent investment research | `Resume_Nicolas_Roldan_Schroeder.pdf` | No specific acquisition valuation without source disclosure verification |
| DiDi / KONNEN, Industrial Engineering, UP, expected June 2028 | `Resume_Nicolas_Roldan_Schroeder.pdf` | Previous employment; do not expose confidential company data |
| Process mapping HR coordinator, area manager, OKR 9-box | Prior project process materials | Process design; no live HR system or real employee profiles |
| Airport IATA positions in `data/airports.ts` | Manually entered approximate reference coordinates for map visualization | Verify using a current public-domain airport gazetteer (e.g., OurAirports) before using for navigation. Not route-level data. |
| Airport background WebP | Independently generated editorial artwork; no third-party UI or words | Conceptual image, not a photograph documenting the research team's activities |

## Original contributors
- Flight Delay Big Data: Santiago Nicolás Roldán Schroeder, José Miguel Guevara, Diego García. The team shared a Databricks workspace/account for the advanced analysis. Account used does not prove or disprove individual contribution.
- Predicting Irrigation Need: Santiago Nicolás Roldán Schroeder, José Miguel Guevara, Sofía Villegas.
- FRAME, energy and organizational process work were academic/group exercises; list specific collaborator names only when authorized and verified.

## Do not repeat earlier generated visual claims
Generated web mockups previously included ROC-AUC 0.89, 12.8M flights for 2018–24, 26% delay reduction, 18% irrigation savings, 10,000 photos archived, 21% operational efficiency, 36 mm estimated water, and other fictional financial values. **None of those are published as factual outcomes in this source code.**
