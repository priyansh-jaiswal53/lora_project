import React, { createContext, useContext, useState, useEffect } from 'react';
import { db, ref, onValue } from '../lib/firebase';
import toast from 'react-hot-toast';

const DataContext = createContext();

export const DataProvider = ({ children }) => {
  const [nodes, setNodes] = useState({
    node1: { temperature: 0, humidity: 0, rssi: 0, snr: 0, status: 'offline', lastUpdated: 0, type: 'TH' },
    node2: { light: 0, rssi: 0, snr: 0, status: 'offline', lastUpdated: 0, type: 'LDR' }
  });

  const [history, setHistory] = useState([]);
  const [systemStatus, setSystemStatus] = useState('offline');

  const [settings, setSettings] = useState({
    tempHigh: 35,
    tempLow: 15,
    humHigh: 70,
    humLow: 30,
    lightDark: 300,
    lightBright: 800,
    offlineTimeout: 30000 // 30 seconds
  });

  // Independent Offline detection for each node
  useEffect(() => {
    const timer = setInterval(() => {
      const now = Date.now();
      setNodes(prev => {
        let anyOnline = false;
        const updated = { ...prev };
        
        Object.keys(updated).forEach(key => {
          if (updated[key].lastUpdated > 0 && (now - updated[key].lastUpdated > settings.offlineTimeout)) {
            updated[key].status = 'offline';
          }
          if (updated[key].status === 'online') anyOnline = true;
        });
        
        setSystemStatus(anyOnline ? 'online' : 'offline');
        return updated;
      });
    }, 5000);

    return () => clearInterval(timer);
  }, [settings.offlineTimeout]);

  // SEPARATE LISTENERS for independent node status tracking
  useEffect(() => {
    const setupListener = (nodeKey) => {
      const nodeRef = ref(db, `nodes/${nodeKey}`);
      return onValue(nodeRef, (snapshot) => {
        const data = snapshot.val();
        if (data) {
          const timestamp = Date.now();
          setNodes(prev => ({
            ...prev,
            [nodeKey]: { 
              ...data, 
              lastUpdated: timestamp, 
              status: 'online' 
            }
          }));

          // Add specific node update to history
          setHistory(h => [...h.slice(-99), { [nodeKey]: data, timestamp, source: nodeKey }]);
        }
      }, (error) => {
        console.error(`Error listening to ${nodeKey}:`, error);
      });
    };

    const unsub1 = setupListener('node1');
    const unsub2 = setupListener('node2');

    return () => {
      unsub1();
      unsub2();
    };
  }, []);

  return (
    <DataContext.Provider value={{ nodes, history, systemStatus, settings, setSettings }}>
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => useContext(DataContext);
