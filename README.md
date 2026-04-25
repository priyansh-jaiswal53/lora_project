# SMART LORA ENVIRONMENTAL MONITORING SYSTEM

A premium, production-grade IoT dashboard built for real-time environmental monitoring via LoRa and Firebase.

## 🚀 Features
- **Real-time Synchronization**: Instant updates using Firebase Realtime Database.
- **Glassmorphism UI**: Futuristic dark theme with neon accents and sleek transitions.
- **Responsive Design**: Custom layouts for Desktop (Sidebar) and Mobile (Bottom Nav).
- **Interactive Analytics**: Historical trends visualized with Recharts (Temp, Hum, RSSI).
- **Smart Alerts**: Threshold-based notifications for critical environmental conditions.
- **Hardware Ready**: Optimized for ESP32 & SX1278 LoRa systems.

## 🛠️ Tech Stack
- **Frontend**: React.js, Tailwind CSS, Framer Motion (Animations), Lucide React (Icons).
- **Data Source**: Firebase SDK (Realtime Database).
- **Charts**: Recharts.

## 📦 Getting Started

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Configure Firebase**:
   Open `src/lib/firebase.js` and replace the placeholder credentials with your Firebase project config.

3. **Database Structure**:
   The app expects the following structure in your Realtime Database:
   - `/liveData`: Current status of the node.
   - `/history`: Collection of historical logs.

4. **Run Development Server**:
   ```bash
   npm run dev
   ```

## 📡 Hardware Settings (LoRa)
- **Frequency**: 433 MHz
- **Spreading Factor**: SF7
- **Bandwidth**: 125 kHz
- **Coding Rate**: 4/5

## 📝 License
This project is for engineering educational purposes.
