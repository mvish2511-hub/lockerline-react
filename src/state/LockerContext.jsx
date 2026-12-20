import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from 'react';

const LockerContext = createContext(null);

export function LockerProvider({ children }) {
  const [residentFlat, setResidentFlat] = useState('302');
  const [now, setNow] = useState(Date.now);
  const [version, setVersion] = useState(0);

  const changed = useCallback(() => {
    setNow(Date.now());
    setVersion((v) => v + 1);
  }, []);

  // Update the countdown every second without reloading parcel data.
  useEffect(() => {
    const timer = setInterval(() => {
      setNow(Date.now());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const value = {
    residentFlat,
    setResidentFlat,
    now,
    version,
    changed,
  };

  return (
    <LockerContext.Provider value={value}>
      {children}
    </LockerContext.Provider>
  );
}

export function useLocker() {
  return useContext(LockerContext);
}
