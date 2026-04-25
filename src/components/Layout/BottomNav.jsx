import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, TrendingUp, Cpu, Bell, Settings } from 'lucide-react';
import { motion } from 'framer-motion';

const BottomNav = () => {
  const navItems = [
    { icon: LayoutDashboard, path: '/', label: 'Home' },
    { icon: TrendingUp, path: '/analytics', label: 'History' },
    { icon: Cpu, path: '/device', label: 'Device' },
    { icon: Bell, path: '/alerts', label: 'Alerts' },
    { icon: Settings, path: '/settings', label: 'Config' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 h-20 lg:hidden flex items-center justify-around bg-background/40 backdrop-blur-3xl border-t border-white/5 px-2 pb-5 z-50 rounded-t-[32px] shadow-[0_-10px_30px_rgba(0,0,0,0.5)]">
      {navItems.map((item) => (
        <NavLink
          key={item.path}
          to={item.path}
          className={({ isActive }) =>
            `relative flex flex-col items-center gap-1 p-2 transition-all duration-500 ${
              isActive ? 'text-accent-cyan' : 'text-slate-500'
            }`
          }
        >
          {({ isActive }) => (
            <>
              <motion.div
                animate={{ 
                  scale: isActive ? 1.2 : 1,
                  y: isActive ? -4 : 0 
                }}
              >
                <item.icon className={`w-6 h-6 ${isActive ? 'drop-shadow-[0_0_8px_rgba(0,242,255,0.5)]' : ''}`} />
              </motion.div>
              <span className={`text-[9px] font-bold uppercase tracking-widest transition-opacity duration-300 ${isActive ? 'opacity-100' : 'opacity-0'}`}>
                {item.label}
              </span>
              {isActive && (
                <motion.div 
                  layoutId="bottom-nav-active"
                  className="absolute -top-3 w-1.5 h-1.5 rounded-full bg-accent-cyan shadow-[0_0_10px_#00f2ff]"
                />
              )}
            </>
          )}
        </NavLink>
      ))}
    </nav>
  );
};

export default BottomNav;
