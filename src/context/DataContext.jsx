import React, { createContext, useContext, useState, useEffect } from 'react';
import { db, ref, onValue } from '../lib/firebase';

const DataContext = createContext();

export const DataProvider = ({ children }) => {
  const [liveData, setLiveData] = useState({
    temperature: 0,
    humidity: 0,
    rssi: 0,
    snr: 0,
    packetCount: 0,
    nodeId: 'NODE_01',
    status: 'offline',
    lastUpdated: Date.now()
  });

  const [history, setHistory] = useState([]);
  const [settings, setSettings] = useState({
    tempThreshold: 40,
    humThreshold: 20,
    rssiThreshold: -110,
    refreshRate: 5000
  });

  useEffect(() => {
    // Live Data Listener
    const liveRef = ref(db, 'liveData');
    const isMockMode = !import.meta.env.VITE_FIREBASE_API_KEY || import.meta.env.VITE_FIREBASE_API_KEY === 'YOUR_API_KEY';

    if (isMockMode) {
      console.log("🛠️ Running in Mock Mode (No Firebase Credentials Found)");
      const demoInterval = setInterval(() => {
        setLiveData(prev => ({
          ...prev,
          temperature: 25 + Math.random() * 5,
          humidity: 50 + Math.random() * 20,
          rssi: -70 - Math.random() * 30,
          snr: 5 + Math.random() * 5,
          packetCount: prev.packetCount + 1,
          lastUpdated: Date.now(),
          status: 'online'
        }));
      }, 3000);

      // Generate initial mock history
      const mockHistory = Array.from({ length: 20 }).map((_, i) => ({
        id: `mock-${i}`,
        temperature: 25 + Math.random() * 5,
        humidity: 50 + Math.random() * 20,
        rssi: -80 + Math.random() * 10,
        packetCount: 100 + i,
        timestamp: Date.now() - (20 - i) * 600000
      }));
      setHistory(mockHistory);

      return () => clearInterval(demoInterval);
    }

    const unsubscribeLive = onValue(liveRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        setLiveData(data);
      }
    });

    // History Listener (Last 100 entries for charts)
    const historyRef = ref(db, 'history');
    const unsubscribeHistory = onValue(historyRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        // Convert object to array and sort by timestamp
        const logs = Object.keys(data).map(key => ({
          id: key,
          ...data[key]
        })).sort((a, b) => a.timestamp - b.timestamp);
        
        setHistory(logs.slice(-100)); // Keep last 100 for performance
      }
    });

    return () => {
      unsubscribeLive();
      unsubscribeHistory();
    };
  }, []);

  return (
    <DataContext.Provider value={{ liveData, history, settings, setSettings }}>
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => useContext(DataContext);
