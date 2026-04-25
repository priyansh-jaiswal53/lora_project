import React from 'react';
import { motion } from 'framer-motion';
import { useData } from '../context/DataContext';
import { Thermometer, Droplets, Signal, Activity, Package, Clock, ShieldCheck } from 'lucide-react';

const StatCard = ({ title, value, unit, icon: Icon, color, delay }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay }}
    className="glass-card p-6 flex flex-col gap-4 relative overflow-hidden group hover:border-white/20 transition-all duration-300"
  >
    <div className={`absolute top-0 right-0 w-24 h-24 bg-${color}/10 blur-3xl -mr-8 -mt-8 group-hover:bg-${color}/20 transition-all`} />
    
    <div className="flex items-center justify-between">
      <div className={`p-3 rounded-xl bg-background border border-white/5`}>
        <Icon className={`w-6 h-6 text-${color}`} />
      </div>
      <span className="text-[10px] uppercase font-bold text-slate-500 tracking-widest">{title}</span>
    </div>

    <div className="flex items-baseline gap-1">
      <span className="text-3xl font-bold text-white leading-none">
        {typeof value === 'number' ? value.toFixed(1) : value}
      </span>
      <span className="text-sm font-medium text-slate-400">{unit}</span>
    </div>
  </motion.div>
);

const Dashboard = () => {
  const { liveData } = useData();

  const cards = [
    { title: 'Temperature', value: liveData.temperature, unit: '°C', icon: Thermometer, color: 'accent-cyan', delay: 0.1 },
    { title: 'Humidity', value: liveData.humidity, unit: '%', icon: Droplets, color: 'accent-blue', delay: 0.2 },
    { title: 'RSSI Signal', value: liveData.rssi, unit: 'dBm', icon: Signal, color: 'accent-purple', delay: 0.3 },
    { title: 'SNR Ratio', value: liveData.snr, unit: 'dB', icon: Activity, color: 'success', delay: 0.4 },
    { title: 'Packet Count', value: liveData.packetCount, unit: 'Total', icon: Package, color: 'alert-orange', delay: 0.5 },
  ];

  const getStatusColor = (status) => {
    if (status === 'online') return 'text-success';
    return 'text-alert';
  };

  return (
    <div className="space-y-8 pb-20 lg:pb-8">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold text-white tracking-tight">System Overview</h2>
          <p className="text-slate-400 text-sm">Real-time environmental synchronization</p>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="glass-card px-4 py-2 flex items-center gap-3">
             <div className={`w-2 h-2 rounded-full animate-pulse ${liveData.status === 'online' ? 'bg-success shadow-[0_0_8px_#10b981]' : 'bg-alert shadow-[0_0_8px_#f43f5e]'}`} />
             <span className="text-xs font-bold uppercase tracking-wider">{liveData.status}</span>
          </div>
          <div className="glass-card px-4 py-2 flex items-center gap-3">
            <Clock className="w-4 h-4 text-slate-400" />
            <span className="text-xs text-slate-300">
              {new Date(liveData.lastUpdated).toLocaleTimeString()}
            </span>
          </div>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
        {cards.map((card, i) => (
          <StatCard key={card.title} {...card} />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="lg:col-span-2 glass-card p-8 bg-gradient-to-br from-white/[0.02] to-transparent"
        >
          <div className="flex items-center justify-between mb-8">
            <h3 className="font-bold flex items-center gap-2">
               <ShieldCheck className="w-5 h-5 text-accent-cyan" />
               Node Intelligence
            </h3>
            <span className="text-[10px] bg-accent-cyan/10 text-accent-cyan px-2 py-1 rounded-full font-bold uppercase tracking-widest border border-accent-cyan/20">
              Active: {liveData.nodeId}
            </span>
          </div>
          
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
            <div className="space-y-1">
              <p className="text-[10px] text-slate-500 font-bold uppercase">Uptime</p>
              <p className="text-xl font-bold text-white">99.8%</p>
            </div>
            <div className="space-y-1">
              <p className="text-[10px] text-slate-500 font-bold uppercase">Latency</p>
              <p className="text-xl font-bold text-white">42ms</p>
            </div>
            <div className="space-y-1">
              <p className="text-[10px] text-slate-500 font-bold uppercase">Gateway</p>
              <p className="text-xl font-bold text-white">WIFI_01</p>
            </div>
            <div className="space-y-1">
              <p className="text-[10px] text-slate-500 font-bold uppercase">Version</p>
              <p className="text-xl font-bold text-white">v2.1</p>
            </div>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className="glass-card p-6 border-accent-cyan/20 relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-accent-cyan/5 -z-10" />
          <h3 className="text-sm font-bold mb-4 uppercase tracking-tighter text-accent-cyan">Quick Actions</h3>
          <div className="space-y-3">
             <button className="w-full glass-button py-3 text-xs font-bold uppercase tracking-widest text-white flex items-center justify-center gap-2">
               Reboot Node
             </button>
             <button className="w-full glass-button py-3 text-xs font-bold uppercase tracking-widest text-white/50 cursor-not-allowed">
               Force Sync
             </button>
             <button className="w-full bg-accent-cyan/10 hover:bg-accent-cyan/20 border border-accent-cyan/30 py-3 text-xs font-bold uppercase tracking-widest text-accent-cyan transition-all">
               Deep Clean Logs
             </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Dashboard;
