import React from 'react';
import { useData } from '../context/DataContext';
import { Save, Bell, Sun, Thermometer, Wifi, Droplets } from 'lucide-react';
import toast from 'react-hot-toast';

const Settings = () => {
  const { settings, setSettings } = useData();

  const handleSave = (e) => {
    e.preventDefault();
    toast.success('System thresholds updated!', {
      style: { background: '#0b1020', color: '#fff', border: '1px solid rgba(255,255,255,0.1)' }
    });
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setSettings(prev => ({ ...prev, [name]: Number(value) }));
  };

  return (
    <div className="space-y-8 pb-24 lg:pb-12 max-w-4xl">
      <header>
        <h2 className="text-3xl font-bold text-white tracking-tight">System Configuration</h2>
        <p className="text-slate-500 text-sm">Define thresholds for human-readable data interpretation</p>
      </header>

      <form onSubmit={handleSave} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Temperature Settings */}
          <section className="glass-card p-6 space-y-4">
            <div className="flex items-center gap-2 text-accent-cyan mb-2">
              <Thermometer className="w-4 h-4" />
              <h3 className="text-xs font-bold uppercase tracking-widest">Temperature Boundaries</h3>
            </div>
            <div className="space-y-3">
              <div>
                <label className="text-[10px] font-bold text-slate-500 uppercase">High Threshold (°C)</label>
                <input type="number" name="tempHigh" value={settings.tempHigh} onChange={handleChange} className="w-full bg-background border border-white/5 rounded-xl px-4 py-3 text-white text-sm outline-none focus:border-accent-cyan transition-colors" />
              </div>
              <div>
                <label className="text-[10px] font-bold text-slate-500 uppercase">Low Threshold (°C)</label>
                <input type="number" name="tempLow" value={settings.tempLow} onChange={handleChange} className="w-full bg-background border border-white/5 rounded-xl px-4 py-3 text-white text-sm outline-none focus:border-accent-cyan transition-colors" />
              </div>
            </div>
          </section>

          {/* Humidity Settings */}
          <section className="glass-card p-6 space-y-4">
            <div className="flex items-center gap-2 text-accent-blue mb-2">
              <Droplets className="w-4 h-4" />
              <h3 className="text-xs font-bold uppercase tracking-widest">Humidity Boundaries</h3>
            </div>
            <div className="space-y-3">
              <div>
                <label className="text-[10px] font-bold text-slate-500 uppercase">High Threshold (%)</label>
                <input type="number" name="humHigh" value={settings.humHigh} onChange={handleChange} className="w-full bg-background border border-white/5 rounded-xl px-4 py-3 text-white text-sm outline-none focus:border-accent-blue transition-colors" />
              </div>
              <div>
                <label className="text-[10px] font-bold text-slate-500 uppercase">Low Threshold (%)</label>
                <input type="number" name="humLow" value={settings.humLow} onChange={handleChange} className="w-full bg-background border border-white/5 rounded-xl px-4 py-3 text-white text-sm outline-none focus:border-accent-blue transition-colors" />
              </div>
            </div>
          </section>

          {/* Light Settings */}
          <section className="glass-card p-6 space-y-4">
            <div className="flex items-center gap-2 text-alert-orange mb-2">
              <Sun className="w-4 h-4" />
              <h3 className="text-xs font-bold uppercase tracking-widest">LDR Sensitivity</h3>
            </div>
            <div className="space-y-3">
              <div>
                <label className="text-[10px] font-bold text-slate-500 uppercase">Dark Threshold (LDR)</label>
                <input type="number" name="lightDark" value={settings.lightDark} onChange={handleChange} className="w-full bg-background border border-white/5 rounded-xl px-4 py-3 text-white text-sm outline-none focus:border-alert-orange transition-colors" />
              </div>
              <div>
                <label className="text-[10px] font-bold text-slate-500 uppercase">Bright Threshold (LDR)</label>
                <input type="number" name="lightBright" value={settings.lightBright} onChange={handleChange} className="w-full bg-background border border-white/5 rounded-xl px-4 py-3 text-white text-sm outline-none focus:border-alert-orange transition-colors" />
              </div>
            </div>
          </section>

          {/* Connection Settings */}
          <section className="glass-card p-6 space-y-4">
            <div className="flex items-center gap-2 text-accent-purple mb-2">
              <Wifi className="w-4 h-4" />
              <h3 className="text-xs font-bold uppercase tracking-widest">Connectivity</h3>
            </div>
            <div className="space-y-3">
              <div>
                <label className="text-[10px] font-bold text-slate-500 uppercase">Offline Timeout (ms)</label>
                <input type="number" name="offlineTimeout" value={settings.offlineTimeout} onChange={handleChange} className="w-full bg-background border border-white/5 rounded-xl px-4 py-3 text-white text-sm outline-none focus:border-accent-purple transition-colors" />
                <p className="text-[9px] text-slate-600 mt-1 italic">Default: 30,000ms (30 seconds)</p>
              </div>
            </div>
          </section>
        </div>

        <button type="submit" className="w-full bg-accent-cyan hover:bg-accent-cyan/90 text-background font-bold py-4 rounded-2xl flex items-center justify-center gap-2 transition-all active:scale-[0.98] shadow-lg shadow-accent-cyan/10">
          <Save className="w-5 h-5" />
          Apply Configuration
        </button>
      </form>
    </div>
  );
};

export default Settings;
