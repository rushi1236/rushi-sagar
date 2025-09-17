<!--
title: Volatility Forecasting (NIFTY 50)
date: 2025-09-12
excerpt: Built a reproducible pipeline to fetch NIFTY data, engineer volatility features (realized, implied, GARCH, ARIMA), train models and save predictions for backtesting.
-->

 Volatility Forecasting (NIFTY 50)

This project develops an end-to-end pipeline for forecasting short-horizon realized volatility on the NIFTY 50 index. The pipeline is organized into clear stages: ingestion, feature engineering, model training, and prediction export — each stage saving intermediate artifacts so experiments are auditable and repeatable.

**Ingestion & basic measures.** Historical NIFTY OHLCV was downloaded programmatically (yfinance) and persisted as CSV and pickle files. From the raw series I computed log returns and several rolling volatility measures (10/20/30-day historical vol) to serve both as descriptive signals and as targets for forward-looking models.

**Feature engineering.** The pipeline builds a compact set of features useful for short-horizon volatility forecasting: lagged absolute returns, rolling standard deviations, rolling means, day-of-week indicators, days-to-expiry (for derivative-relevant timing), and the difference between short and long horizon volatility (hv10 − hv30). Features were z-scored where appropriate to make model training stable. Forward targets (`hv10_fwd`, `hv20_fwd`, `hv30_fwd`) were computed as forward realized vol and rows with missing targets were dropped to prevent leakage.

**Models & evaluation.** I trained three tree-based regressors — Random Forest, Gradient Boosting, and XGBoost — using an 80/20 train/test split (time-ordered). After imputing missing features, models produced full-series predictions which were saved as CSV for downstream backtests. On the dataset used, test set MSEs were low (example full-series MSEs: RandomForest ≈ 0.00146, XGBoost ≈ 0.00132), indicating the models captured a substantial portion of short-run volatility structure. All models, predictions and training artifacts are versioned in the repo.

**Reproducibility & integration.** The predictions are written to `data/processed/underlying_price_with_preds.csv` and are consumed directly by the options backtest notebook. This separation — model outputs as plain CSV — allows the backtest layer to be agnostic to how predictions were produced and makes it straightforward to swap models or add ensembling.

**Next steps.** Improve feature richness (add microstructure features, implied vol surface), compare probabilistic forecasts (quantile regression), and incorporate more realistic transaction cost and slippage assumptions in downstream strategy evaluation. The code and notebooks are structured so a reviewer can re-run the full flow end-to-end.
