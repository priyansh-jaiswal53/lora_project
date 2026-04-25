/**
 * SMART LORA - IoT NODE SIMULATOR
 * This script simulates the LoRa Gateway sending data to the dashboard.
 * Run this in your terminal to see how data is structured.
 */

const simulatePacket = () => {
  const packet = {
    temperature: (22 + Math.random() * 8).toFixed(1),
    humidity: (55 + Math.random() * 15).toFixed(1),
    rssi: Math.floor(-70 - Math.random() * 30),
    snr: (5 + Math.random() * 5).toFixed(1),
    packetCount: Math.floor(Math.random() * 1000),
    nodeId: "NODE_01",
    status: "online",
    lastUpdated: new Date().toLocaleTimeString()
  };

  console.clear();
  console.log("==========================================");
  console.log("   🛰️  LoRa GATEWAY SIMULATOR ACTIVE      ");
  console.log("==========================================");
  console.log(`[${packet.lastUpdated}] Incoming LoRa Packet:`);
  console.log(`>> Node ID:   ${packet.nodeId}`);
  console.log(`>> Temp:      ${packet.temperature} °C`);
  console.log(`>> Humidity:  ${packet.humidity} %`);
  console.log(`>> Signal:    ${packet.rssi} dBm (RSSI)`);
  console.log(`>> Status:    ${packet.status}`);
  console.log("------------------------------------------");
  console.log("Status: Sending to Firebase Realtime DB...");
  console.log("==========================================");
};

console.log("Simulation starting... (Ctrl+C to stop)");
setInterval(simulatePacket, 3000);
simulatePacket();
