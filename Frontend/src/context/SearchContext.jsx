import { createContext, useContext, useState, useEffect } from 'react';

const SearchContext = createContext();

export function SearchProvider({ children }) {
  // Recently Searched Flights
  const [recentSearches, setRecentSearches] = useState(() => {
    const stored = localStorage.getItem('recentSearches');
    return stored ? JSON.parse(stored) : [];
  });

  // Saved Trips / Wishlist
  const [savedTrips, setSavedTrips] = useState(() => {
    const stored = localStorage.getItem('savedTrips');
    return stored ? JSON.parse(stored) : [];
  });

  // Price Alerts
  const [priceAlerts, setPriceAlerts] = useState(() => {
    const stored = localStorage.getItem('priceAlerts');
    return stored ? JSON.parse(stored) : [];
  });

  // Recently Viewed Flights
  const [recentlyViewed, setRecentlyViewed] = useState(() => {
    const stored = localStorage.getItem('recentlyViewed');
    return stored ? JSON.parse(stored) : [];
  });

  useEffect(() => {
    localStorage.setItem('recentSearches', JSON.stringify(recentSearches));
  }, [recentSearches]);

  useEffect(() => {
    localStorage.setItem('savedTrips', JSON.stringify(savedTrips));
  }, [savedTrips]);

  useEffect(() => {
    localStorage.setItem('priceAlerts', JSON.stringify(priceAlerts));
  }, [priceAlerts]);

  useEffect(() => {
    localStorage.setItem('recentlyViewed', JSON.stringify(recentlyViewed));
  }, [recentlyViewed]);

  // Add to recent searches
  const addRecentSearch = (search) => {
    const newSearch = {
      ...search,
      id: Date.now(),
      timestamp: new Date().toISOString(),
    };
    setRecentSearches((prev) => {
      // Remove duplicates and keep max 10
      const filtered = prev.filter(
        (s) => !(s.from === search.from && s.to === search.to)
      );
      return [newSearch, ...filtered].slice(0, 10);
    });
  };

  // Clear recent searches
  const clearRecentSearches = () => setRecentSearches([]);

  // Save trip to wishlist
  const saveTrip = (trip) => {
    const newTrip = {
      ...trip,
      id: Date.now(),
      savedAt: new Date().toISOString(),
    };
    setSavedTrips((prev) => [...prev, newTrip]);
  };

  // Remove trip from wishlist
  const removeTrip = (tripId) => {
    setSavedTrips((prev) => prev.filter((t) => t.id !== tripId));
  };

  // Check if trip is saved
  const isTripSaved = (tripId) => {
    return savedTrips.some((t) => t.id === tripId);
  };

  // Add price alert
  const addPriceAlert = (alert) => {
    const newAlert = {
      ...alert,
      id: Date.now(),
      createdAt: new Date().toISOString(),
      active: true,
    };
    setPriceAlerts((prev) => [...prev, newAlert]);
  };

  // Remove price alert
  const removePriceAlert = (alertId) => {
    setPriceAlerts((prev) => prev.filter((a) => a.id !== alertId));
  };

  // Add to recently viewed
  const addRecentlyViewed = (flight) => {
    setRecentlyViewed((prev) => {
      const filtered = prev.filter((f) => f.id !== flight.id);
      return [flight, ...filtered].slice(0, 10);
    });
  };

  // Clear recently viewed
  const clearRecentlyViewed = () => setRecentlyViewed([]);

  const value = {
    recentSearches,
    addRecentSearch,
    clearRecentSearches,
    savedTrips,
    saveTrip,
    removeTrip,
    isTripSaved,
    priceAlerts,
    addPriceAlert,
    removePriceAlert,
    recentlyViewed,
    addRecentlyViewed,
    clearRecentlyViewed,
  };

  return (
    <SearchContext.Provider value={value}>
      {children}
    </SearchContext.Provider>
  );
}

export function useSearch() {
  const context = useContext(SearchContext);
  if (!context) {
    throw new Error('useSearch must be used within SearchProvider');
  }
  return context;
}
