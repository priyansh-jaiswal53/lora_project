import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useData } from '../context/DataContext';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import { Download, Calendar, Filter, FileText } from 'lucide-react';

const ChartCard = ({ title, data, dataKey, color, unit }) => (
  <motion.div 
    initial={{ opacity: 0, scale: 0.95 }}
    animate={{ opacity: 1, scale: 1 }}
    className="glass-card p-6 h-[400px] flex flex-col"
  >
    <div className="flex items-center justify-between mb-6">
      <h3 className="font-bold text-sm text-slate-300 uppercase tracking-widest">{title}</h3>
      <div className="flex items-center gap-2">
         <span className={`w-2 h-2 rounded-full`} style={{ backgroundColor: color }} />
         <span className="text-xs text-slate-500 font-medium">{unit}</span>
      </div>
    </div>
    <div className="flex-1 min-h-0">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data}>
          <defs>
            <linearGradient id={`gradient-${dataKey}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor={color} stopOpacity={0.3}/>
              <stop offset="95%" stopColor={color} stopOpacity={0}/>
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
          <XAxis 
            dataKey="timestamp" 
            tickFormatter={(time) => new Date(time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            stroke="rgba(255,255,255,0.3)"
            fontSize={10}
            tickLine={false}
            axisLine={false}
          />
          <YAxis 
            stroke="rgba(255,255,255,0.3)"
            fontSize={10}
            tickLine={false}
            axisLine={false}
            tickFormatter={(val) => `${val}${unit}`}
          />
          <Tooltip 
            contentStyle={{ backgroundColor: '#0b1020', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px' }}
            itemStyle={{ color: '#fff', fontSize: '12px' }}
            labelStyle={{ color: 'rgba(255,255,255,0.5)', fontSize: '10px' }}
            labelFormatter={(time) => new Date(time).toLocaleString()}
          />
          <Area 
            type="monotone" 
            dataKey={dataKey} 
            stroke={color} 
            strokeWidth={3}
            fillOpacity={1} 
            fill={`url(#gradient-${dataKey})`} 
            animationDuration={1500}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  </motion.div>
);

const Analytics = () => {
  const { history } = useData();
  const [timeRange, setTimeRange] = useState('1h');

  const exportCSV = () => {
    const headers = ['Timestamp', 'Temperature', 'Humidity', 'RSSI', 'SNR', 'PacketCount'];
    const rows = history.map(row => [
      new Date(row.timestamp).toLocaleString(),
      row.temperature,
      row.humidity,
      row.rssi,
      row.snr,
      row.packetCount
    ]);

    const csvContent = [headers, ...rows].map(e => e.join(",")).join("\n");
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement("a");
    const url = URL.createObjectURL(blob);
    link.setAttribute("href", url);
    link.setAttribute("download", `environmental_data_${new Date().toISOString()}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-8 pb-20 lg:pb-8">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold text-white tracking-tight">Data Analytics</h2>
          <p className="text-slate-400 text-sm">Long-term environmental trends and patterns</p>
        </div>
        
        <div className="flex items-center gap-3">
           <div className="glass-card flex p-1">
             {['1h', '24h', '7d'].map((range) => (
                <button
                  key={range}
                  onClick={() => setTimeRange(range)}
                  className={`px-4 py-1.5 rounded-lg text-xs font-bold uppercase transition-all ${
                    timeRange === range ? 'bg-accent-cyan text-background' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {range}
                </button>
             ))}
           </div>
           <button 
             onClick={exportCSV}
             className="glass-button p-2.5 flex items-center gap-2 group"
             title="Export CSV"
           >
             <Download className="w-5 h-5 text-accent-cyan group-hover:scale-110 transition-transform" />
             <span className="hidden sm:inline text-xs font-bold">Export CSV</span>
           </button>
           <button className="glass-button p-2.5 flex items-center gap-2 group" title="Download PDF">
             <FileText className="w-5 h-5 text-accent-purple group-hover:scale-110 transition-transform" />
             <span className="hidden sm:inline text-xs font-bold">Report PDF</span>
           </button>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ChartCard 
          title="Temperature History" 
          data={history} 
          dataKey="temperature" 
          color="#00f2ff" 
          unit="°C"
        />
        <ChartCard 
          title="Humidity History" 
          data={history} 
          dataKey="humidity" 
          color="#a855f7" 
          unit="%"
        />
        <ChartCard 
          title="Signal Strength (RSSI)" 
          data={history} 
          dataKey="rssi" 
          color="#3b82f6" 
          unit="dBm"
        />
        <ChartCard 
          title="Packet Transmission" 
          data={history} 
          dataKey="packetCount" 
          color="#10b981" 
          unit="pkts"
        />
      </div>
    </div>
  );
};

export default Analytics;
