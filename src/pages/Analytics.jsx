import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useData } from '../context/DataContext';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Download, FileText, Activity } from 'lucide-react';

const ChartCard = ({ title, data, dataKey, color, unit }) => (
  <motion.div 
    initial={{ opacity: 0, scale: 0.98 }}
    animate={{ opacity: 1, scale: 1 }}
    className="glass-card p-6 h-[350px] flex flex-col"
  >
    <div className="flex items-center justify-between mb-6">
      <h3 className="font-bold text-xs text-slate-400 uppercase tracking-widest">{title}</h3>
      <span className="text-xs text-slate-600 font-medium">{unit}</span>
    </div>
    <div className="flex-1 min-h-0">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data}>
          <defs>
            <linearGradient id={`gradient-${dataKey}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor={color} stopOpacity={0.2}/>
              <stop offset="95%" stopColor={color} stopOpacity={0}/>
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" vertical={false} />
          <XAxis 
            dataKey="timestamp" 
            tickFormatter={(time) => new Date(time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            stroke="rgba(255,255,255,0.2)"
            fontSize={9}
            tickLine={false}
            axisLine={false}
          />
          <YAxis 
            stroke="rgba(255,255,255,0.2)"
            fontSize={9}
            tickLine={false}
            axisLine={false}
          />
          <Tooltip 
            contentStyle={{ backgroundColor: '#0b1020', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', fontSize: '10px' }}
          />
          <Area 
            type="monotone" 
            dataKey={dataKey} 
            stroke={color} 
            strokeWidth={2.5}
            fillOpacity={1} 
            fill={`url(#gradient-${dataKey})`} 
            animationDuration={1000}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  </motion.div>
);

const Analytics = () => {
  const { history } = useData();
  const [timeRange, setTimeRange] = useState('Session');

  // Flatten history for specific node keys
  const chartData = history.map(entry => ({
    timestamp: entry.timestamp,
    temp: entry.node1?.temperature || 0,
    hum: entry.node1?.humidity || 0,
    light: entry.node2?.light || 0,
    rssi1: entry.node1?.rssi || 0,
    rssi2: entry.node2?.rssi || 0,
  }));

  const exportCSV = () => {
    const headers = ['Timestamp', 'Node1_Temp', 'Node1_Hum', 'Node2_Light', 'Node1_RSSI', 'Node2_RSSI'];
    const rows = chartData.map(d => [
      new Date(d.timestamp).toLocaleString(),
      d.temp, d.hum, d.light, d.rssi1, d.rssi2
    ]);

    const csvContent = [headers, ...rows].map(e => e.join(",")).join("\n");
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = `lora_analytics_${new Date().getTime()}.csv`;
    link.click();
  };

  return (
    <div className="space-y-8 pb-24 lg:pb-12">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold text-white tracking-tight">Temporal Analytics</h2>
          <p className="text-slate-400 text-sm">Long-term data trends across both LoRa nodes</p>
        </div>
        
        <div className="flex items-center gap-3">
           <button 
             onClick={exportCSV}
             className="glass-button px-4 py-2 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-accent-cyan"
           >
             <Download className="w-4 h-4" /> Export CSV
           </button>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ChartCard title="Node 1: Temperature" data={chartData} dataKey="temp" color="#00f2ff" unit="°C" />
        <ChartCard title="Node 1: Humidity" data={chartData} dataKey="hum" color="#a855f7" unit="%" />
        <ChartCard title="Node 2: Light Intensity" data={chartData} dataKey="light" color="#f59e0b" unit="LDR" />
        <ChartCard title="System Signal (Node 1 RSSI)" data={chartData} dataKey="rssi1" color="#3b82f6" unit="dBm" />
      </div>
    </div>
  );
};

export default Analytics;
