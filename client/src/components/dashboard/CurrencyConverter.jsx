import React, { useState } from 'react';
import { ArrowRightLeft, RefreshCw, TrendingUp } from 'lucide-react';
import { useCurrency } from '../../context/CurrencyContext';
import '../../styles/CurrencyConverter.css';

const CurrencyConverter = () => {
  const { currencies, rates, ratesLoading, lastFetched, convert, currency, refreshRates } =
    useCurrency();

  const [amount, setAmount] = useState('1');
  const [fromCurrency, setFromCurrency] = useState('INR');
  const [toCurrency, setToCurrency] = useState('USD');
  const [result, setResult] = useState(null);

  const handleConvert = () => {
    const val = parseFloat(amount);
    if (!val || val <= 0) return;
    const converted = convert(val, fromCurrency, toCurrency);
    setResult(converted);
  };

  const handleSwap = () => {
    setFromCurrency(toCurrency);
    setToCurrency(fromCurrency);
    setResult(null);
  };

  // Popular pairs for quick-glance rate ticker
  const popularPairs = [
    { from: 'USD', to: 'INR' },
    { from: 'EUR', to: 'INR' },
    { from: 'GBP', to: 'INR' },
    { from: 'JPY', to: 'INR' },
    { from: 'AED', to: 'INR' },
    { from: 'USD', to: 'EUR' },
  ];

  const getFromInfo = currencies.find((c) => c.code === fromCurrency);
  const getToInfo = currencies.find((c) => c.code === toCurrency);

  return (
    <div className="card converter-card">
      <div className="converter-header">
        <div className="converter-title">
          <ArrowRightLeft size={20} />
          <h3>Currency Converter</h3>
        </div>
        <button
          className="refresh-rates-btn"
          onClick={refreshRates}
          disabled={ratesLoading}
          title="Refresh rates"
        >
          <RefreshCw size={15} className={ratesLoading ? 'spin' : ''} />
        </button>
      </div>

      {lastFetched && (
        <p className="rates-updated text-muted">Last updated: {lastFetched}</p>
      )}

      {/* Converter Form */}
      <div className="converter-form">
        <div className="converter-input-group">
          <label className="converter-label">Amount</label>
          <input
            type="number"
            className="converter-input"
            value={amount}
            onChange={(e) => { setAmount(e.target.value); setResult(null); }}
            min="0"
            step="0.01"
            placeholder="Enter amount"
          />
        </div>

        <div className="converter-row">
          <div className="converter-input-group">
            <label className="converter-label">From</label>
            <select
              className="converter-select"
              value={fromCurrency}
              onChange={(e) => { setFromCurrency(e.target.value); setResult(null); }}
            >
              {currencies.map((c) => (
                <option key={c.code} value={c.code}>
                  {c.flag} {c.code} — {c.name}
                </option>
              ))}
            </select>
          </div>

          <button className="swap-btn" onClick={handleSwap} title="Swap currencies">
            <ArrowRightLeft size={18} />
          </button>

          <div className="converter-input-group">
            <label className="converter-label">To</label>
            <select
              className="converter-select"
              value={toCurrency}
              onChange={(e) => { setToCurrency(e.target.value); setResult(null); }}
            >
              {currencies.map((c) => (
                <option key={c.code} value={c.code}>
                  {c.flag} {c.code} — {c.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        <button className="convert-btn" onClick={handleConvert} disabled={ratesLoading}>
          Convert
        </button>

        {result !== null && (
          <div className="convert-result fade-in">
            <div className="result-from">
              <span className="result-flag">{getFromInfo?.flag}</span>
              <span>{parseFloat(amount).toLocaleString()} {fromCurrency}</span>
            </div>
            <span className="result-equals">=</span>
            <div className="result-to">
              <span className="result-flag">{getToInfo?.flag}</span>
              <span className="result-value">{result.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 4 })} {toCurrency}</span>
            </div>
          </div>
        )}
      </div>

      {/* Rate Ticker */}
      <div className="rate-ticker">
        <div className="ticker-title">
          <TrendingUp size={14} />
          <span>Live Rates</span>
        </div>
        <div className="ticker-grid">
          {popularPairs.map(({ from, to }) => {
            const fromInfo = currencies.find((c) => c.code === from);
            const toInfo = currencies.find((c) => c.code === to);
            const rate = rates[to] && rates[from] ? (rates[to] / rates[from]) : null;
            return (
              <div key={`${from}-${to}`} className="ticker-item">
                <span className="ticker-pair">
                  {fromInfo?.flag} {from} → {toInfo?.flag} {to}
                </span>
                <span className="ticker-rate">
                  {rate ? rate.toFixed(2) : '—'}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default CurrencyConverter;
