import React from 'react';
import { Cpu, Wifi, Radio, Zap, Info, Binary } from 'lucide-react';
import { useData } from '../context/DataContext';

const DeviceInfoGroup = ({ title, items, status }) => (
  <div className={`glass-card p-6 flex flex-col gap-4 border-l-4 ${status === 'online' ? 'border-l-success' : 'border-l-alert'}`}>
    <h3 className="font-bold text-xs text-slate-300 uppercase tracking-widest flex items-center gap-2">
       {title.includes('Node') ? <Radio className="w-4 h-4 text-accent-cyan" /> : <Wifi className="w-4 h-4 text-accent-purple" />}
       {title}
       <span className={`ml-auto text-[9px] px-2 py-0.5 rounded-full ${status === 'online' ? 'bg-success/10 text-success' : 'bg-alert/10 text-alert'}`}>
         {status.toUpperCase()}
       </span>
    </h3>
    <div className="space-y-4 mt-2">
      {items.map((item) => (
        <div key={item.label} className="flex justify-between items-center border-b border-white/[0.03] pb-2 last:border-0 last:pb-0">
          <span className="text-[11px] text-slate-500 font-bold uppercase">{item.label}</span>
          <span className="text-xs text-white font-medium">{item.value}</span>
        </div>
      ))}
    </div>
  </div>
);

const Device = () => {
  const { nodes } = useData();

  const node1Info = [
    { label: 'Sensor', value: 'AHT20 (TH)' },
    { label: 'Protocol', value: 'LoRa 433MHz' },
    { label: 'RSSI', value: `${nodes.node1.rssi} dBm` },
    { label: 'Last SNR', value: `${nodes.node1.snr} dB` },
  ];

  const node2Info = [
    { label: 'Sensor', value: 'LDR (Light)' },
    { label: 'Protocol', value: 'LoRa 433MHz' },
    { label: 'RSSI', value: `${nodes.node2.rssi} dBm` },
    { label: 'Last SNR', value: `${nodes.node2.snr} dB` },
  ];

  return (
    <div className="space-y-8 pb-24 lg:pb-12">
      <header>
        <h2 className="text-3xl font-bold text-white tracking-tight">Infrastructure</h2>
        <p className="text-slate-400 text-sm">Real-time status of LoRa transmission nodes</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <DeviceInfoGroup title="Node 1 (Environmental)" items={node1Info} status={nodes.node1.status} />
        <DeviceInfoGroup title="Node 2 (Ambient Light)" items={node2Info} status={nodes.node2.status} />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
         <div className="glass-card p-6 border-white/5">
            <Zap className="w-6 h-6 text-accent-cyan mb-3" />
            <h4 className="text-sm font-bold text-white mb-1 tracking-tight">Polling Logic</h4>
            <p className="text-[10px] text-slate-500 leading-relaxed">System polls nodes sequentially with a 2-second gap to prevent LoRa packet collision.</p>
         </div>
         <div className="glass-card p-6 border-white/5">
            <Binary className="w-6 h-6 text-accent-purple mb-3" />
            <h4 className="text-sm font-bold text-white mb-1 tracking-tight">Data Integrity</h4>
            <p className="text-[10px] text-slate-500 leading-relaxed">Checksum validation on all incoming radio packets before Firebase synchronization.</p>
         </div>
         <div className="glass-card p-6 border-white/5">
            <Info className="w-6 h-6 text-success mb-3" />
            <h4 className="text-sm font-bold text-white mb-1 tracking-tight">Node Recovery</h4>
            <p className="text-[10px] text-slate-500 leading-relaxed">Automatic retry mechanism (3 attempts) if a node fails to acknowledge a data request.</p>
         </div>
      </div>
    </div>
  );
};

export default Device;
