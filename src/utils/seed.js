/**
 * FIREBASE SELLING TOOL
 * Run this to populate your database with dummy data for presentation.
 */
import { db, ref, set, push } from '../lib/firebase';

export const seedMockData = () => {
  const liveRef = ref(db, 'liveData');
  set(liveRef, {
    temperature: 28.5,
    humidity: 61.2,
    rssi: -78,
    snr: 9.2,
    packetCount: 154,
    nodeId: 'NODE_01',
    status: 'online',
    lastUpdated: Date.now()
  });

  const historyRef = ref(db, 'history');
  // Generate 50 points of history
  for (let i = 0; i < 50; i++) {
    const timestamp = Date.now() - (50 - i) * 1000 * 60 * 10; // spaced 10 mins apart
    push(historyRef, {
      temperature: 25 + Math.random() * 10,
      humidity: 50 + Math.random() * 20,
      rssi: -70 - Math.random() * 30,
      snr: 5 + Math.random() * 5,
      packetCount: 100 + i,
      timestamp
    });
  }
  
  console.log("Mock data seeded successfully.");
};
