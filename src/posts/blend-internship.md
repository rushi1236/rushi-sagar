<!--
title: Internship — Blend Café: Forecasting & Production Workflows
date: 2025-09-13
excerpt: Built demand-forecasting and dynamic-pricing models, automated A/B pipelines and deployed reproducible ETL & dashboards during a hands-on internship.
-->

Internship — Blend Café: Forecasting & Production Workflows

During my internship at Blend Café I worked on applied forecasting, automation and reproducible delivery. The project objective was pragmatic: improve revenue and operational decision-making by deploying a data-driven demand forecast and dynamic pricing pipeline that the operations team could rely on.

I began by ingesting point-of-sale data and cleaning transaction-level logs into a compact time-series dataset for modelling. Feature engineering included calendar effects, lagged sales, rolling means and promotional flags. I trained gradient-boosted models (XGBoost) to predict expected customer volume at the daily/slot level and validated them using walk-forward evaluation to avoid look-ahead bias.

The models drove a dynamic pricing experiment: by estimating demand elasticities and forecasting volume, we simulated small price adjustments to rebalance utilization. The combination of forecasting and price tests increased revenue per seat by ~12% and improved customer retention by ~18% during the pilot. To make these gains reproducible I containerized the ETL and model scoring code with Docker, added unit tests for data transforms, and documented experiment assumptions and parameter choices.

I also automated A/B testing pipelines and produced a monitoring dashboard surfaced to operations. The dashboard showed expected vs actual volume, revenue lift estimates, and alerting for data quality issues (missing logs, duplicate transactions). That made it easy for non-technical stakeholders to interpret model outputs and act with confidence.

Lessons learned: (1) reproducibility is as important as model accuracy — unit tests and containerized environments reduce operational risk; (2) walk-forward evaluation and realistic holdout policies prevent deployment surprises; (3) simple models with strong monitoring often outperform complex models that are hard to productionize.

This internship sharpened my focus on building reproducible, operational ML workflows — skills I now apply to my quantitative research and trading projects.
