import { createContext, useContext, useState, useEffect } from 'react';

const StoreContext = createContext();

export const StoreProvider = ({ children }) => {
  const [activeStore, setActiveStore] = useState(() => {
    const stored = localStorage.getItem('activeStore');
    return stored || 'general';
  });

  useEffect(() => {
    localStorage.setItem('activeStore', activeStore);
    
    // Update CSS variables for dynamic theming
    const root = document.documentElement;
    
    if (activeStore === 'sports') {
      // Green theme for Sports
      root.style.setProperty('--color-primary-50', '#f0fdf4');
      root.style.setProperty('--color-primary-100', '#dcfce7');
      root.style.setProperty('--color-primary-200', '#bbf7d0');
      root.style.setProperty('--color-primary-300', '#86efac');
      root.style.setProperty('--color-primary-400', '#4ade80');
      root.style.setProperty('--color-primary-500', '#22c55e');
      root.style.setProperty('--color-primary-600', '#16a34a');
      root.style.setProperty('--color-primary-700', '#15803d');
      root.style.setProperty('--color-primary-800', '#166534');
      root.style.setProperty('--color-primary-900', '#14532d');
    } else if (activeStore === 'stationery') {
      // Blue theme for Stationery
      root.style.setProperty('--color-primary-50', '#eff6ff');
      root.style.setProperty('--color-primary-100', '#dbeafe');
      root.style.setProperty('--color-primary-200', '#bfdbfe');
      root.style.setProperty('--color-primary-300', '#93c5fd');
      root.style.setProperty('--color-primary-400', '#60a5fa');
      root.style.setProperty('--color-primary-500', '#3b82f6');
      root.style.setProperty('--color-primary-600', '#2563eb');
      root.style.setProperty('--color-primary-700', '#1d4ed8');
      root.style.setProperty('--color-primary-800', '#1e40af');
      root.style.setProperty('--color-primary-900', '#1e3a8a');
    } else {
      // Orange theme for General (default)
      root.style.setProperty('--color-primary-50', '#fff7ed');
      root.style.setProperty('--color-primary-100', '#ffedd5');
      root.style.setProperty('--color-primary-200', '#fed7aa');
      root.style.setProperty('--color-primary-300', '#fdba74');
      root.style.setProperty('--color-primary-400', '#fb923c');
      root.style.setProperty('--color-primary-500', '#f97316');
      root.style.setProperty('--color-primary-600', '#ea580c');
      root.style.setProperty('--color-primary-700', '#c2410c');
      root.style.setProperty('--color-primary-800', '#9a3412');
      root.style.setProperty('--color-primary-900', '#7c2d12');
    }
  }, [activeStore]);

  const setStore = (store) => {
    setActiveStore(store);
  };

  const storeConfig = {
    general: {
      name: 'ShopNow',
      tagline: 'Your one-stop shop for everything',
      logo: '/assets/logo/logo.png',
    },
    sports: {
      name: 'SportsZone',
      tagline: 'Gear up for victory',
      logo: '/assets/logo/sports-logo.png',
    },
    stationery: {
      name: 'StationeryHub',
      tagline: 'Everything for your creative journey',
      logo: '/assets/logo/stationery-logo.png',
    },
  };

  return (
    <StoreContext.Provider
      value={{
        activeStore,
        setStore,
        currentConfig: storeConfig[activeStore] || storeConfig.general,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => {
  const context = useContext(StoreContext);
  if (!context) {
    throw new Error('useStore must be used within a StoreProvider');
  }
  return context;
};
