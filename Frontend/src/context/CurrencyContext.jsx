import { createContext, useContext, useState, useEffect } from 'react';

const CurrencyContext = createContext();

const currencies = {
  USD: { symbol: '$', name: 'US Dollar', rate: 1 },
  INR: { symbol: '₹', name: 'Indian Rupee', rate: 83.5 },
  EUR: { symbol: '€', name: 'Euro', rate: 0.92 },
  GBP: { symbol: '£', name: 'British Pound', rate: 0.79 },
  AUD: { symbol: 'A$', name: 'Australian Dollar', rate: 1.53 },
  CAD: { symbol: 'C$', name: 'Canadian Dollar', rate: 1.36 },
};

export function CurrencyProvider({ children }) {
  const [currency, setCurrency] = useState(() => {
    const stored = localStorage.getItem('currency');
    return stored && currencies[stored] ? stored : 'USD';
  });

  useEffect(() => {
    localStorage.setItem('currency', currency);
  }, [currency]);

  const convertPrice = (priceInUSD) => {
    const converted = priceInUSD * currencies[currency].rate;
    return Math.round(converted);
  };

  const formatPrice = (priceInUSD) => {
    const converted = convertPrice(priceInUSD);
    return `${currencies[currency].symbol}${converted.toLocaleString()}`;
  };

  const value = {
    currency,
    setCurrency,
    currencies,
    convertPrice,
    formatPrice,
  };

  return (
    <CurrencyContext.Provider value={value}>
      {children}
    </CurrencyContext.Provider>
  );
}

export function useCurrency() {
  const context = useContext(CurrencyContext);
  if (!context) {
    throw new Error('useCurrency must be used within CurrencyProvider');
  }
  return context;
}
