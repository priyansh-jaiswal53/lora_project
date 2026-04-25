import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, TrendingUp, Cpu, Bell, Settings, Radio, Activity } from 'lucide-react';
import { motion } from 'framer-motion';
import { useData } from '../../context/DataContext';

const Sidebar = () => {
  const { nodes, systemStatus } = useData();

  const navItems = [
    { icon: LayoutDashboard, label: 'Dashboard', path: '/' },
    { icon: TrendingUp, label: 'Analytics', path: '/analytics' },
    { icon: Cpu, label: 'Devices', path: '/device' },
    { icon: Bell, label: 'Alerts', path: '/alerts' },
    { icon: Settings, label: 'Settings', path: '/settings' },
  ];

  return (
    <aside className="hidden lg:flex flex-col w-64 h-screen fixed left-0 top-0 glass-card rounded-none border-r border-white/5 bg-background/50 backdrop-blur-2xl z-50">
      <div className="p-6 flex items-center gap-3">
        <div className="w-10 h-10 bg-accent-cyan/10 rounded-xl flex items-center justify-center border border-accent-cyan/30 shadow-[0_0_15px_rgba(0,242,255,0.1)]">
          <Radio className="w-6 h-6 text-accent-cyan" />
        </div>
        <div>
          <h1 className="font-bold text-sm tracking-tighter text-white">SMART LORA</h1>
          <p className="text-[10px] text-accent-cyan uppercase tracking-widest font-bold">Monitor v1.0</p>
        </div>
      </div>

      <nav className="flex-1 px-4 py-6 space-y-2">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 group ${
                isActive 
                ? 'bg-accent-cyan/10 text-accent-cyan border border-accent-cyan/20' 
                : 'text-slate-400 hover:text-white hover:bg-white/5'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <item.icon className="w-5 h-5" />
                <span className="font-medium text-sm">{item.label}</span>
                {isActive && (
                  <motion.div 
                    layoutId="active-indicator"
                    className="ml-auto w-1.5 h-1.5 rounded-full bg-accent-cyan"
                  />
                )}
              </>
            )}
          </NavLink>
        ))}
      </nav>

      {/* Interactive Health Section */}
      <div className="p-6">
        <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/5 space-y-3">
          <div className="flex items-center justify-between">
            <p className="text-[10px] uppercase text-slate-500 font-bold">Node Status</p>
            <Activity className="w-3 h-3 text-slate-600" />
          </div>
          
          <div className="space-y-2">
            {Object.keys(nodes).map((key) => {
              const node = nodes[key];
              return (
                <div key={key} className="flex items-center justify-between group cursor-help">
                  <span className="text-[10px] text-slate-400 font-medium capitalize">
                    {key.replace('node', 'Node ')}
                  </span>
                  <div className="flex items-center gap-1.5">
                    <span className={`text-[8px] font-bold uppercase ${node.status === 'online' ? 'text-success' : 'text-alert'}`}>
                      {node.status}
                    </span>
                    <div className={`w-1.5 h-1.5 rounded-full ${node.status === 'online' ? 'bg-success shadow-[0_0_5px_#10b981]' : 'bg-alert'}`} />
                  </div>
                </div>
              );
            })}
          </div>

          <div className="pt-2 border-t border-white/5 mt-2">
            <p className="text-[9px] text-slate-500 italic">
              {systemStatus === 'online' ? 'Infrastructure healthy' : 'Connection issues detected'}
            </p>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
