import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useData } from '../context/DataContext';
import { AlertTriangle, WifiOff, Thermometer, Sun, CheckCircle2, BellRing } from 'lucide-react';

const AlertItem = ({ title, message, type, time, icon: Icon, nodeId }) => {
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
          <span className="text-[9px] font-bold opacity-60 uppercase">{nodeId}</span>
        </div>
        <p className="text-xs text-white/80 leading-relaxed font-medium">{message}</p>
      </div>
    </motion.div>
  );
};

const Alerts = () => {
  const { nodes, settings } = useData();
  
  const activeAlerts = [];

  // Node 1 Alerts
  if (nodes.node1.status === 'offline') {
    activeAlerts.push({ id: 'n1-off', title: 'Node 1 Disconnected', message: 'Environmental sensor (TH) is not responding to polling.', type: 'critical', nodeId: 'Node 1', icon: WifiOff });
  } else {
    if (nodes.node1.temperature > settings.tempHigh) {
      activeAlerts.push({ id: 'n1-temp', title: 'High Temperature', message: `Critical heat detected: ${nodes.node1.temperature}°C`, type: 'critical', nodeId: 'Node 1', icon: Thermometer });
    }
    if (nodes.node1.humidity < settings.humLow) {
      activeAlerts.push({ id: 'n1-hum', title: 'Low Humidity', message: `Dry environment detected: ${nodes.node1.humidity}%`, type: 'warning', nodeId: 'Node 1', icon: AlertTriangle });
    }
  }

  // Node 2 Alerts
  if (nodes.node2.status === 'offline') {
    activeAlerts.push({ id: 'n2-off', title: 'Node 2 Disconnected', message: 'Ambient light sensor (LDR) is not responding.', type: 'critical', nodeId: 'Node 2', icon: WifiOff });
  } else {
    if (nodes.node2.light < settings.lightDark) {
      activeAlerts.push({ id: 'n2-light', title: 'Low Light Condition', message: 'Area is currently dark or sensor obscured.', type: 'info', nodeId: 'Node 2', icon: Sun });
    }
  }

  return (
    <div className="space-y-8 pb-24 lg:pb-12 max-w-4xl">
      <header className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-white tracking-tight">Active Notifications</h2>
          <p className="text-slate-400 text-sm">Real-time alerts for both Node 1 and Node 2</p>
        </div>
        <div className="relative">
          <BellRing className={`w-6 h-6 ${activeAlerts.length > 0 ? 'text-alert animate-bounce' : 'text-slate-600'}`} />
          {activeAlerts.length > 0 && (
            <span className="absolute -top-1 -right-1 w-4 h-4 bg-alert rounded-full text-[10px] flex items-center justify-center font-bold text-white shadow-lg">
              {activeAlerts.length}
            </span>
          )}
        </div>
      </header>

      <div className="space-y-4 min-h-[400px]">
        <AnimatePresence mode="popLayout">
          {activeAlerts.length > 0 ? (
            activeAlerts.map((alert) => (
              <AlertItem key={alert.id} {...alert} />
            ))
          ) : (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex flex-col items-center justify-center h-full py-20 text-center space-y-4"
            >
              <div className="w-16 h-16 rounded-full bg-success/10 flex items-center justify-center border border-success/20">
                <CheckCircle2 className="w-8 h-8 text-success" />
              </div>
              <div>
                <h3 className="font-bold text-white">All Systems Clear</h3>
                <p className="text-slate-500 text-xs mt-1">Both nodes are active and within safe operating parameters.</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Alerts;
