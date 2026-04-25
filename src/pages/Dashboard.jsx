import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useData } from '../context/DataContext';
import { Thermometer, Droplets, Signal, Activity, Sun, Clock, Wifi, LayoutGrid, ShieldAlert, ChevronRight, X } from 'lucide-react';
import { AnimatedNumber, interpretData, RelativeTime } from '../utils/helpers';

const SensorCard = ({ title, value, unit, icon: Icon, color, type, settings, nodeId, lastUpdated, status }) => {
  const interpretation = interpretData(type, value, settings);
  const [pulse, setPulse] = useState(false);

  useEffect(() => {
    if (lastUpdated > 0 && status === 'online') {
      setPulse(true);
      const timer = setTimeout(() => setPulse(false), 2000);
      return () => clearTimeout(timer);
    }
  }, [lastUpdated, status]);
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ 
        opacity: 1, 
        y: 0,
        backgroundColor: pulse ? 'rgba(255, 255, 255, 0.08)' : 'rgba(255, 255, 255, 0.03)',
        borderColor: pulse ? 'rgba(255, 255, 255, 0.2)' : 'rgba(255, 255, 255, 0.05)'
      }}
      className={`glass-card p-5 md:p-6 relative overflow-hidden group border-l-4 transition-all duration-700 ${
        status === 'offline' ? 'border-l-slate-700 grayscale-[0.8] opacity-70' : `border-l-${color}`
      }`}
    >
      <AnimatePresence>
        {pulse && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 0.1, scale: 1.2 }}
            exit={{ opacity: 0 }}
            className={`absolute inset-0 bg-${color} -z-10 blur-2xl`}
          />
        )}
      </AnimatePresence>

      <div className="flex justify-between items-start mb-4">
        <div className={`p-2 rounded-lg bg-background border border-white/5`}>
          <Icon className={`w-4 h-4 md:w-5 md:h-5 text-${color} ${pulse ? 'animate-bounce' : ''}`} />
        </div>
        <div className="text-right">
          <p className="text-[9px] md:text-[10px] uppercase font-bold text-slate-500 tracking-widest">{title}</p>
          <p className="text-[8px] md:text-[9px] font-medium text-slate-400">{nodeId}</p>
        </div>
      </div>

      <div className="flex items-baseline gap-2 mb-2">
        <h3 className={`text-2xl md:text-3xl font-bold tracking-tighter transition-colors duration-500 ${status === 'offline' ? 'text-slate-600' : 'text-white'}`}>
          {status === 'offline' ? (
            <span className="tracking-widest">---</span>
          ) : (
            <AnimatedNumber value={value} precision={type === 'light' ? 0 : 1} />
          )}
        </h3>
        {status !== 'offline' && <span className="text-[10px] md:text-xs font-medium text-slate-400 uppercase">{unit}</span>}
      </div>

      <div className="flex items-center justify-between mt-4 pt-4 border-t border-white/5">
        <span className={`text-[9px] md:text-[10px] font-bold uppercase tracking-wider ${status === 'offline' ? 'text-slate-500' : interpretation.color}`}>
          {status === 'offline' ? 'OFFLINE' : interpretation.text}
        </span>
        <span className="text-[8px] md:text-[9px] text-slate-500 flex items-center gap-1">
          <Clock className="w-3 h-3" />
          <RelativeTime timestamp={lastUpdated} />
        </span>
      </div>
    </motion.div>
  );
};

const Dashboard = () => {
  const { nodes, systemStatus, settings } = useData();
  const [showHealthModal, setShowHealthModal] = useState(false);

  const getSystemSummary = () => {
    const activeNodes = Object.values(nodes).filter(n => n.status === 'online').length;
    if (activeNodes === 0) return "System Offline. Check receiver power.";
    if (activeNodes < 2) return "Partial Connection. One node unreachable.";
    return "All Systems Operational. Environment Stable.";
  };

  const SignalInfo = ({ nodeId, nodeData }) => {
    const isOffline = nodeData.status === 'offline';
    const rssiInterpret = interpretData('rssi', nodeData.rssi, settings);
    const snrInterpret = interpretData('snr', nodeData.snr, settings);

    return (
      <div className="space-y-4">
        <p className="text-[9px] md:text-[10px] font-bold text-slate-500 uppercase tracking-widest">{nodeId} Signal</p>
        <div className="space-y-3">
          <div className="flex justify-between items-end">
            <span className="text-[10px] md:text-xs text-slate-400 font-medium">
              RSSI 
              <span className={`ml-1 text-[7px] md:text-[8px] uppercase ${isOffline ? 'text-alert' : rssiInterpret.color}`}>
                ({isOffline ? 'OFF' : rssiInterpret.text})
              </span>
            </span>
            <span className={`text-lg md:text-xl font-bold tracking-tighter ${isOffline ? 'text-slate-700' : 'text-white'}`}>
              {isOffline ? '###' : <AnimatedNumber value={nodeData.rssi} precision={0} />}
            </span>
          </div>
          <div className="flex justify-between items-end">
            <span className="text-[10px] md:text-xs text-slate-400 font-medium">
              SNR 
              <span className={`ml-1 text-[7px] md:text-[8px] uppercase ${isOffline ? 'text-alert' : snrInterpret.color}`}>
                ({isOffline ? 'OFF' : snrInterpret.text})
              </span>
            </span>
            <span className={`text-lg md:text-xl font-bold tracking-tighter ${isOffline ? 'text-slate-700' : 'text-white'}`}>
              {isOffline ? '###' : <AnimatedNumber value={nodeData.snr} precision={1} />}
            </span>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6 md:space-y-8 pb-28 lg:pb-12">
      {/* Mobile Header Optimization */}
      <header className="flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-accent-cyan/10 flex items-center justify-center lg:hidden">
               <Activity className="w-4 h-4 text-accent-cyan" />
            </div>
            <div>
              <h2 className="text-lg md:text-3xl font-bold text-white tracking-tight leading-none">Environmental Dashboard</h2>
              <p className="text-slate-500 text-[10px] md:text-sm mt-1">{getSystemSummary()}</p>
            </div>
          </div>

          <button 
            onClick={() => setShowHealthModal(true)}
            className="lg:hidden p-2 rounded-full bg-white/5 border border-white/5 active:scale-95 transition-transform"
          >
             <div className={`w-2.5 h-2.5 rounded-full ${systemStatus === 'online' ? 'bg-success animate-pulse' : 'bg-alert'}`} />
          </button>
        </div>
        
        {/* Mobile Health Stats (Condensed) */}
        <div className="flex lg:hidden gap-2 overflow-x-auto pb-2 no-scrollbar">
           {Object.keys(nodes).map(key => (
             <div key={key} className="flex-shrink-0 glass-card px-3 py-2 flex items-center gap-2 bg-white/[0.01]">
               <div className={`w-1.5 h-1.5 rounded-full ${nodes[key].status === 'online' ? 'bg-success' : 'bg-alert'}`} />
               <span className="text-[9px] font-bold text-slate-400 uppercase tracking-tighter">{key.replace('node', 'N')}</span>
             </div>
           ))}
        </div>
      </header>

      {/* Sensor Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
        <SensorCard title="Temperature" value={nodes.node1.temperature} unit="°C" icon={Thermometer} color="accent-cyan" type="temperature" settings={settings} nodeId="Node 1 (TH)" lastUpdated={nodes.node1.lastUpdated} status={nodes.node1.status} />
        <SensorCard title="Humidity" value={nodes.node1.humidity} unit="%" icon={Droplets} color="accent-blue" type="humidity" settings={settings} nodeId="Node 1 (TH)" lastUpdated={nodes.node1.lastUpdated} status={nodes.node1.status} />
        <SensorCard title="Light Level" value={nodes.node2.light} unit="LDR" icon={Sun} color="alert-orange" type="light" settings={settings} nodeId="Node 2 (LDR)" lastUpdated={nodes.node2.lastUpdated} status={nodes.node2.status} />
      </div>

      {/* Link Quality & Interpretation */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6">
        <section className="glass-card p-6 md:p-8">
           <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                <Signal className="w-4 h-4 text-accent-purple" />
                <h3 className="font-bold text-sm text-slate-200">LoRa Link Quality</h3>
              </div>
           </div>
           
           <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-8">
              <SignalInfo nodeId="Node 1" nodeData={nodes.node1} />
              <SignalInfo nodeId="Node 2" nodeData={nodes.node2} />
           </div>
        </section>

        <section className="glass-card p-6 md:p-8">
           <div className="flex items-center gap-2 mb-6">
              <ShieldAlert className="w-4 h-4 text-alert" />
              <h3 className="font-bold text-sm text-slate-200 uppercase tracking-widest">Interpreted Status</h3>
           </div>
           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
              <div className="flex items-center justify-between p-4 rounded-xl bg-white/[0.01] border border-white/5">
                 <span className="text-[10px] md:text-sm text-slate-500 uppercase font-bold">Node 1 Env</span>
                 <div className="text-right">
                    <p className={`text-xs md:text-sm font-bold ${nodes.node1.status === 'offline' ? 'text-slate-600' : interpretData('temperature', nodes.node1.temperature, settings).color}`}>
                      {nodes.node1.status === 'online' ? interpretData('temperature', nodes.node1.temperature, settings).text : '---'}
                    </p>
                 </div>
              </div>
              <div className="flex items-center justify-between p-4 rounded-xl bg-white/[0.01] border border-white/5">
                 <span className="text-[10px] md:text-sm text-slate-500 uppercase font-bold">Node 2 Light</span>
                 <div className="text-right">
                    <p className={`text-xs md:text-sm font-bold ${nodes.node2.status === 'offline' ? 'text-slate-600' : interpretData('light', nodes.node2.light, settings).color}`}>
                      {nodes.node2.status === 'online' ? interpretData('light', nodes.node2.light, settings).text : '---'}
                    </p>
                 </div>
              </div>
           </div>
        </section>
      </div>

      {/* Health Modal for Mobile */}
      <AnimatePresence>
        {showHealthModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 lg:hidden">
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setShowHealthModal(false)}
              className="absolute inset-0 bg-background/80 backdrop-blur-md" 
            />
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }}
              className="glass-card p-6 w-full max-w-sm relative z-10"
            >
               <div className="flex justify-between items-center mb-6">
                  <h3 className="font-bold text-white uppercase tracking-widest text-sm">System Health</h3>
                  <button onClick={() => setShowHealthModal(false)} className="p-2 text-slate-500"><X className="w-5 h-5" /></button>
               </div>
               <div className="space-y-4">
                  {Object.keys(nodes).map(key => (
                    <div key={key} className="flex justify-between items-center p-3 rounded-lg bg-white/5">
                       <span className="text-xs text-white capitalize">{key.replace('node', 'Node ')}</span>
                       <div className="flex items-center gap-2">
                          <span className={`text-[10px] font-bold uppercase ${nodes[key].status === 'online' ? 'text-success' : 'text-alert'}`}>{nodes[key].status}</span>
                          <div className={`w-2 h-2 rounded-full ${nodes[key].status === 'online' ? 'bg-success' : 'bg-alert'}`} />
                       </div>
                    </div>
                  ))}
               </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Dashboard;
