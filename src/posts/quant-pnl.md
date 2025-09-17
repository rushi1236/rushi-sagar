<!--
title: Quant P&L Analysis — Options Strategies
date: 2025-09-12
excerpt: Processed NIFTY & SPY data, engineered volatility features and backtested multiple option strategies; outputs and diagnostics were saved for reproducible analysis.
-->

Quant P&L Analysis — Options Strategies

This project demonstrates a reproducible pipeline for analyzing option strategy performance using feature-driven forecasts for realized volatility. The aim was to build a transparent workflow that (1) ingests spot and volatility features, (2) aligns and cleans inputs, (3) runs a family of option strategies, and (4) saves P&L outputs for inspection and reporting.

Data and preprocessing started with OHLCV time series for the NIFTY index and SPY (S&P500 ETF). I standardised price columns, coerced numeric types, and computed forward targets used by downstream models. Feature files included realized, implied, GARCH, and ARIMA volatility estimates; each file was normalized and aligned by date to enable consistent signal generation.

For the strategy layer I implemented a small suite of options-based strategies commonly used to trade volatility: long/short straddle, long/short strangle, and iron condor. The backtest routine `run_all_strategies` performs the following steps for each strategy: load spot and pred files, construct trade-level cashflows, adjust for simple transaction cost assumptions, compute P&L time series, and write CSV outputs and summary statistics to `data/strategies_output/nse/`. Final summary and cumulative-PnL plots were generated automatically and saved to disk so results are directly inspectable.

Key outputs: the backtest runner saved separate PnL CSVs per strategy (e.g., `long_straddle_pnl.csv`) and a `summary.csv` plus a `cumulative_pnl.png` visualization. These artifacts make it fast to audit live results, check edge cases and re-run analyses with modified cost or execution assumptions.

Lessons learned: (1) aligning feature timestamps and ensuring consistent forward targets is critical — subtle misalignments create look-ahead bias; (2) PnL sensitivity to transaction costs and holding rules is large in volatility-driven strategies, so realistic cost modeling matters for any deployment discussion; (3) saving intermediate CSV artifacts and plots makes reproducibility and review straightforward for teammates.

Next steps include experimenting with more realistic execution slippage models, integrating alternative volatility forecasts as features, and automating a daily job to refresh the dataset and re-run selected backtests. Full code, notebooks and output CSVs are available in my repository for review.
