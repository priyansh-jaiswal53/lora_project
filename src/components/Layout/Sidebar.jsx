import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, TrendingUp, Cpu, Bell, Settings, Radio } from 'lucide-react';
import { motion } from 'framer-motion';

const Sidebar = () => {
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
        <div className="w-10 h-10 bg-accent-cyan/10 rounded-xl flex items-center justify-center border border-accent-cyan/30">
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
            <item.icon className="w-5 h-5" />
            <span className="font-medium text-sm">{item.label}</span>
            <motion.div 
              layoutId="active-indicator"
              className="ml-auto w-1.5 h-1.5 rounded-full bg-accent-cyan opacity-0 group-hover:opacity-100 transition-opacity"
            />
          </NavLink>
        ))}
      </nav>

      <div className="p-6">
        <div className="p-4 rounded-2xl bg-gradient-to-br from-accent-purple/10 to-accent-blue/10 border border-white/5">
          <p className="text-[10px] uppercase text-accent-purple font-bold mb-1">System Health</p>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-success animate-pulse" />
            <span className="text-xs text-slate-300 font-medium">All nodes active</span>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
