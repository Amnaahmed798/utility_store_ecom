import { createContext, useContext, useState, useEffect } from 'react';

const LocationContext = createContext();

export const LocationProvider = ({ children }) => {
  const [userLocation, setUserLocation] = useState(() => {
    const stored = localStorage.getItem('userAddress');
    const storedLandmark = localStorage.getItem('userLandmark');
    return stored ? { address: stored, landmark: storedLandmark } : null;
  });

  const setLocation = (address, landmark) => {
    localStorage.setItem('userAddress', address);
    localStorage.setItem('userLandmark', landmark);
    setUserLocation({ address, landmark });
  };

  const clearLocation = () => {
    localStorage.removeItem('userAddress');
    localStorage.removeItem('userLandmark');
    setUserLocation(null);
  };

  return (
    <LocationContext.Provider value={{ userLocation, setLocation, clearLocation }}>
      {children}
    </LocationContext.Provider>
  );
};

export const useLocation = () => {
  const context = useContext(LocationContext);
  if (!context) {
    throw new Error('useLocation must be used within a LocationProvider');
  }
  return context;
};
