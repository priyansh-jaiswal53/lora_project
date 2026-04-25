import React from 'react';
import { motion } from 'framer-motion';
import { Cpu, Wifi, Radio, Zap, Info, Binary } from 'lucide-react';

const DeviceInfoGroup = ({ title, items }) => (
  <div className="glass-card p-6 flex flex-col gap-4">
    <h3 className="font-bold text-sm text-accent-cyan uppercase tracking-widest flex items-center gap-2">
       {title === 'Sender Node' ? <Radio className="w-4 h-4" /> : <Wifi className="w-4 h-4" />}
       {title}
    </h3>
    <div className="space-y-4">
      {items.map((item) => (
        <div key={item.label} className="flex justify-between items-center border-b border-white/[0.03] pb-3 last:border-0 last:pb-0">
          <span className="text-sm text-slate-500 font-medium">{item.label}</span>
          <span className="text-sm text-white font-bold">{item.value}</span>
        </div>
      ))}
    </div>
  </div>
);

const Device = () => {
  const senderInfo = [
    { label: 'Node ID', value: 'NODE_01' },
    { label: 'Sensor Type', value: 'AHT20' },
    { label: 'MCU', value: 'ESP32-C3' },
    { label: 'LoRa Frequency', value: '433 MHz' },
    { label: 'Spreading Factor', value: 'SF7' },
    { label: 'TX Power', value: '17 dBm' },
  ];

  const receiverInfo = [
    { label: 'Receiver Name', value: 'GATEWAY_MASTER' },
    { label: 'MCU', value: 'ESP32 DevKit V1' },
    { label: 'WiFi Status', value: 'Connected (SSID: IoT_Lab)' },
    { label: 'Local IP', value: '192.168.1.104' },
    { label: 'Last Sync', value: '12 seconds ago' },
    { label: 'Firmware', value: 'v2.1.0-stable' },
  ];

  return (
    <div className="space-y-8 pb-20 lg:pb-8">
      <header>
        <h2 className="text-3xl font-bold text-white tracking-tight">Device Configuration</h2>
        <p className="text-slate-400 text-sm">Technical specifications and hardware parameters</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <DeviceInfoGroup title="Sender Node" items={senderInfo} />
        <DeviceInfoGroup title="Receiver Node" items={receiverInfo} />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
         <div className="glass-card p-6 bg-gradient-to-br from-accent-cyan/5 to-transparent border-accent-cyan/10">
            <Zap className="w-8 h-8 text-accent-cyan mb-4" />
            <h4 className="font-bold text-white mb-1">Ultra Low Power</h4>
            <p className="text-xs text-slate-400">Deep sleep enabled on sender node for extended battery life.</p>
         </div>
         <div className="glass-card p-6 bg-gradient-to-br from-accent-purple/5 to-transparent border-accent-purple/10">
            <Binary className="w-8 h-8 text-accent-purple mb-4" />
            <h4 className="font-bold text-white mb-1">Encrypted Payload</h4>
            <p className="text-xs text-slate-400">LoRa packets are encrypted with AES-128 before transmission.</p>
         </div>
         <div className="glass-card p-6 bg-gradient-to-br from-success/5 to-transparent border-success/10">
            <Info className="w-8 h-8 text-success mb-4" />
            <h4 className="font-bold text-white mb-1">FOTA Ready</h4>
            <p className="text-xs text-slate-400">Firmware Over-The-Air updates are supported via Gateway.</p>
         </div>
      </div>
    </div>
  );
};

export default Device;
