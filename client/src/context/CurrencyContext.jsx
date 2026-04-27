import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';

const CurrencyContext = createContext();

const CURRENCIES = [
  { code: 'INR', symbol: '₹', name: 'Indian Rupee', flag: '🇮🇳' },
  { code: 'USD', symbol: '$', name: 'US Dollar', flag: '🇺🇸' },
  { code: 'EUR', symbol: '€', name: 'Euro', flag: '🇪🇺' },
  { code: 'GBP', symbol: '£', name: 'British Pound', flag: '🇬🇧' },
  { code: 'JPY', symbol: '¥', name: 'Japanese Yen', flag: '🇯🇵' },
  { code: 'AUD', symbol: 'A$', name: 'Australian Dollar', flag: '🇦🇺' },
  { code: 'CAD', symbol: 'C$', name: 'Canadian Dollar', flag: '🇨🇦' },
  { code: 'CHF', symbol: 'Fr', name: 'Swiss Franc', flag: '🇨🇭' },
  { code: 'CNY', symbol: '¥', name: 'Chinese Yuan', flag: '🇨🇳' },
  { code: 'SGD', symbol: 'S$', name: 'Singapore Dollar', flag: '🇸🇬' },
  { code: 'AED', symbol: 'د.إ', name: 'UAE Dirham', flag: '🇦🇪' },
  { code: 'SAR', symbol: '﷼', name: 'Saudi Riyal', flag: '🇸🇦' },
];

// Free API: https://open.er-api.com/v6/latest/{base}
const API_BASE = 'https://open.er-api.com/v6/latest';

export const CurrencyProvider = ({ children }) => {
  const [currency, setCurrency] = useState(
    localStorage.getItem('currency') || 'INR'
  );
  const [rates, setRates] = useState({});
  const [ratesLoading, setRatesLoading] = useState(false);
  const [lastFetched, setLastFetched] = useState(null);

  const fetchRates = useCallback(async (base) => {
    setRatesLoading(true);
    try {
      const res = await fetch(`${API_BASE}/${base}`);
      const data = await res.json();
      if (data.result === 'success') {
        setRates(data.rates);
        setLastFetched(new Date().toLocaleTimeString());
      }
    } catch (err) {
      console.error('Failed to fetch exchange rates', err);
    } finally {
      setRatesLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchRates(currency);
  }, [currency, fetchRates]);

  const changeCurrency = (code) => {
    setCurrency(code);
    localStorage.setItem('currency', code);
  };

  const getCurrencyInfo = (code) => CURRENCIES.find((c) => c.code === code);
  const currentCurrency = getCurrencyInfo(currency);

  const convert = (amount, from, to) => {
    if (!rates || !rates[to]) return null;
    // rates are relative to current base (currency)
    // if from === currency, just multiply by rates[to]
    if (from === currency) return amount * (rates[to] || 1);
    // otherwise we need from→base→to
    if (rates[from] && rates[to]) {
      return (amount / rates[from]) * rates[to];
    }
    return null;
  };

  const BASE_CURRENCY = 'INR';

  const displayAmount = (amountInBase) => {
    if (!rates || !rates[BASE_CURRENCY]) return amountInBase;
    return amountInBase / rates[BASE_CURRENCY];
  };

  const storeAmount = (amountInCurrent) => {
    if (!rates || !rates[BASE_CURRENCY]) return amountInCurrent;
    return amountInCurrent * rates[BASE_CURRENCY];
  };

  return (
    <CurrencyContext.Provider
      value={{
        currency,
        changeCurrency,
        currentCurrency,
        currencies: CURRENCIES,
        getCurrencyInfo,
        rates,
        ratesLoading,
        lastFetched,
        convert,
        displayAmount,
        storeAmount,
        refreshRates: () => fetchRates(currency),
      }}
    >
      {children}
    </CurrencyContext.Provider>
  );
};

export const useCurrency = () => {
  const context = useContext(CurrencyContext);
  if (!context) {
    throw new Error('useCurrency must be used within a CurrencyProvider');
  }
  return context;
};
