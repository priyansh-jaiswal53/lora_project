import React from 'react';
import { motion } from 'framer-motion';
import { useData } from '../context/DataContext';
import { Settings as SettingsIcon, Save, RefreshCw, Moon, Database, Bell } from 'lucide-react';
import toast from 'react-hot-toast';

const Settings = () => {
  const { settings, setSettings } = useData();

  const handleSave = (e) => {
    e.preventDefault();
    toast.success('Configuration saved successfully!', {
      style: {
        background: '#0b1020',
        color: '#fff',
        border: '1px solid rgba(255,255,255,0.1)'
      }
    });
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setSettings(prev => ({
      ...prev,
      [name]: Number(value) || value
    }));
  };

  return (
    <div className="space-y-8 pb-20 lg:pb-8 max-w-2xl">
      <header>
        <h2 className="text-3xl font-bold text-white tracking-tight">System Settings</h2>
        <p className="text-slate-400 text-sm">Dashboard preferences and threshold management</p>
      </header>

      <form onSubmit={handleSave} className="space-y-6">
        <section className="glass-card p-6 space-y-6">
          <div className="flex items-center gap-2 text-accent-cyan border-b border-white/5 pb-4">
             <Bell className="w-5 h-5" />
             <h3 className="font-bold text-sm uppercase tracking-widest">Alert Thresholds</h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase">Temp Alert (°C)</label>
              <input 
                type="number" 
                name="tempThreshold" 
                value={settings.tempThreshold}
                onChange={handleChange}
                className="w-full bg-background border border-white/10 rounded-xl px-4 py-3 text-white focus:border-accent-cyan outline-none transition-all"
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase">Humidity Alert (%)</label>
              <input 
                type="number" 
                name="humThreshold"
                value={settings.humThreshold}
                onChange={handleChange}
                className="w-full bg-background border border-white/10 rounded-xl px-4 py-3 text-white focus:border-accent-cyan outline-none transition-all"
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase">Weak RSSI (dBm)</label>
              <input 
                type="number" 
                name="rssiThreshold"
                value={settings.rssiThreshold}
                onChange={handleChange}
                className="w-full bg-background border border-white/10 rounded-xl px-4 py-3 text-white focus:border-accent-cyan outline-none transition-all"
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase">Refresh Rate (ms)</label>
              <input 
                type="number" 
                name="refreshRate"
                value={settings.refreshRate}
                onChange={handleChange}
                className="w-full bg-background border border-white/10 rounded-xl px-4 py-3 text-white focus:border-accent-cyan outline-none transition-all"
              />
            </div>
          </div>
        </section>

        <section className="glass-card p-6 space-y-6">
          <div className="flex items-center gap-2 text-accent-purple border-b border-white/5 pb-4">
             <Database className="w-5 h-5" />
             <h3 className="font-bold text-sm uppercase tracking-widest">Firebase Sync</h3>
          </div>
          <div className="space-y-4">
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase">RTDB Path</label>
              <input 
                type="text" 
                defaultValue="/environmental_data/nodes/node_01"
                className="w-full bg-background border border-white/10 rounded-xl px-4 py-3 text-white/50 focus:border-accent-purple outline-none transition-all cursor-not-allowed"
                disabled
              />
              <p className="text-[10px] text-slate-500 italic">Centralized path for unified sensor mesh.</p>
            </div>
          </div>
        </section>

        <div className="flex gap-4">
          <button 
            type="submit"
            className="flex-1 bg-accent-cyan hover:bg-accent-cyan/90 text-background font-bold py-4 rounded-2xl flex items-center justify-center gap-2 transition-all transform active:scale-95"
          >
            <Save className="w-5 h-5" />
            Save Configuration
          </button>
          <button 
            type="button"
            className="px-6 glass-button text-white"
          >
            <RefreshCw className="w-5 h-5" />
          </button>
        </div>
      </form>

      <div className="p-6 border border-white/5 rounded-2xl flex items-center justify-between">
         <div className="flex items-center gap-3">
            <Moon className="w-5 h-5 text-slate-400" />
            <div>
              <p className="text-sm font-bold text-white">Interface Mode</p>
              <p className="text-xs text-slate-500">Dark mode is optimized for LoRa monitoring</p>
            </div>
         </div>
         <div className="w-12 h-6 bg-accent-cyan rounded-full relative flex items-center px-1">
            <div className="w-4 h-4 bg-background rounded-full absolute right-1" />
         </div>
      </div>
    </div>
  );
};

export default Settings;
