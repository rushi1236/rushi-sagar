<!--
title: Building Crypto Bot (Ongoing)
date: 2025-09-13
excerpt: Research-first crypto trading system: data pipelines, volatility-aware signals, pragmatic model progression, and disciplined execution & risk controls.
-->

Building Crypto Bot (Ongoing)

This project is a research-first effort to build an end-to-end crypto trading system that goes from tick/1-minute data ingestion to risk-controlled live execution. The design principle is deliberate: prototype fast, validate rigorously, and only graduate ideas to paper- or live-trading when they demonstrate robustness under realistic slippage and execution assumptions.

The initial focus is on liquid majors (BTC, ETH, SOL) and stablecoins for settlement. Data engineering ingests 1-minute ticks and orderbook snapshots to compute realized volatility, orderbook depth features and funding-rate drift. The first-tier models are lightweight, interpretable baselines — EWMA and GARCH — used both as sanity checks and as benchmarks for later neural architectures. As the pipeline matures I plan to introduce LSTM ensembles and probabilistic models, but only after extensive walk-forward validation.

A core requirement is reproducibility. All data transformations, feature artifacts and model predictions are persisted as CSVs and versioned by experiment ID so backtests can be re-run exactly. The pipeline includes: data ingestion → cleaning & resampling → feature engineering (realized vol, orderbook imbalance, funding signals) → model training → prediction export → slippage-aware backtests.

Execution and risk controls are first-order concerns. The system uses CCXT for exchange connectivity, Docker for reproducible deploys, and a Streamlit dashboard for real-time monitoring. Operational controls include trade-only API keys with withdraw disabled, per-trade notional caps, daily P&L stops and an emergency kill switch. These guardrails make it possible to paper-trade and transition to small live capital (e.g., $100–$500) to collect real fills and refine slippage models.

Roadmap: prototype & backtest → paper trade on exchanges/testnets → run small live experiments → iterate using real fill data → scale across exchanges. Along the way I will publish sanitized notebooks, open-source non-sensitive utilities, and short experiment summaries that show design, assumptions, and reproducible results. This effort emphasizes disciplined measurement over hype: validate with walk-forward CV, measure sensitivity to execution costs, and document every experiment for auditability and reproducibility.
