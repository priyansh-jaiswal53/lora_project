import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useData } from '../context/DataContext';
import { AlertTriangle, WifiOff, Thermometer, Droplets, BellRing, CheckCircle2 } from 'lucide-react';

const AlertItem = ({ title, message, type, time, icon: Icon }) => {
  const styles = {
    critical: 'bg-alert/10 border-alert/30 text-alert',
    warning: 'bg-alert-orange/10 border-alert-orange/30 text-alert-orange',
    info: 'bg-accent-cyan/10 border-accent-cyan/30 text-accent-cyan'
  };

  return (
    <motion.div 
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 20 }}
      className={`glass-card p-5 flex items-start gap-4 border ${styles[type]}`}
    >
      <div className={`p-3 rounded-full bg-background border border-inherit`}>
        <Icon className="w-5 h-5" />
      </div>
      <div className="flex-1">
        <div className="flex justify-between items-center mb-1">
          <h4 className="font-bold text-sm uppercase tracking-wider">{title}</h4>
          <span className="text-[10px] font-bold opacity-60 uppercase">{time}</span>
        </div>
        <p className="text-xs text-white/80 leading-relaxed font-medium">{message}</p>
      </div>
    </motion.div>
  );
};

const Alerts = () => {
  const { liveData, settings } = useData();
  
  const alerts = [];

  // Threshold Logic
  if (liveData.temperature > settings.tempThreshold) {
    alerts.push({
      id: 'temp-alert',
      title: 'High Temperature',
      message: `Critical temperature detected: ${liveData.temperature}°C. Threshold: ${settings.tempThreshold}°C.`,
      type: 'critical',
      time: 'Just now',
      icon: Thermometer
    });
  }

  if (liveData.humidity < settings.humThreshold) {
    alerts.push({
      id: 'hum-alert',
      title: 'Low Humidity',
      message: `Environment too dry: ${liveData.humidity}%. Possible sensor fault or dehydration.`,
      type: 'warning',
      time: '2 mins ago',
      icon: Droplets
    });
  }

  if (liveData.status === 'offline') {
    alerts.push({
      id: 'offline-alert',
      title: 'Node Connection Lost',
      message: 'Receiver has not heard from Node_01 in over 1 minute.',
      type: 'critical',
      time: '5 mins ago',
      icon: WifiOff
    });
  }

  if (liveData.rssi < settings.rssiThreshold && liveData.status === 'online') {
    alerts.push({
      id: 'signal-alert',
      title: 'Weak LoRa Signal',
      message: `Signal strength dropped to ${liveData.rssi} dBm. Potential interference or excessive distance.`,
      type: 'warning',
      time: '12 mins ago',
      icon: AlertTriangle
    });
  }

  return (
    <div className="space-y-8 pb-20 lg:pb-8 max-w-4xl">
      <header className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-white tracking-tight">Active Alerts</h2>
          <p className="text-slate-400 text-sm">Real-time status monitoring and notifications</p>
        </div>
        <div className="relative">
          <BellRing className="w-6 h-6 text-accent-cyan animate-bounce" />
          <span className="absolute -top-1 -right-1 w-4 h-4 bg-alert rounded-full text-[10px] flex items-center justify-center font-bold text-white">
            {alerts.length}
          </span>
        </div>
      </header>

      <div className="space-y-4 min-h-[400px]">
        <AnimatePresence mode="popLayout">
          {alerts.length > 0 ? (
            alerts.map((alert) => (
              <AlertItem key={alert.id} {...alert} />
            ))
          ) : (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex flex-col items-center justify-center h-full py-20 text-center space-y-4"
            >
              <div className="w-20 h-20 rounded-full bg-success/10 flex items-center justify-center border border-success/20">
                <CheckCircle2 className="w-10 h-10 text-success" />
              </div>
              <div>
                <h3 className="font-bold text-white text-lg">System Status Clear</h3>
                <p className="text-slate-500 text-sm">All environmental parameters are within safe thresholds.</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="p-6 glass-card border-dashed border-white/10 bg-transparent">
         <h4 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-4">Notification Settings</h4>
         <div className="flex flex-wrap gap-4">
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" defaultChecked className="accent-accent-cyan" />
              <span className="text-xs font-medium">Email Alerts</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" defaultChecked className="accent-accent-cyan" />
              <span className="text-xs font-medium">Push Notifications</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" className="accent-accent-cyan" />
              <span className="text-xs font-medium">SMS Notifications</span>
            </label>
         </div>
      </div>
    </div>
  );
};

export default Alerts;
