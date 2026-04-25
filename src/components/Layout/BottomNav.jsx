import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, TrendingUp, Cpu, Bell, Settings } from 'lucide-react';

const BottomNav = () => {
  const navItems = [
    { icon: LayoutDashboard, path: '/' },
    { icon: TrendingUp, path: '/analytics' },
    { icon: Cpu, path: '/device' },
    { icon: Bell, path: '/alerts' },
    { icon: Settings, path: '/settings' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 h-16 lg:hidden flex items-center justify-around bg-background/80 backdrop-blur-2xl border-t border-white/5 px-4 pb-safe z-50">
      {navItems.map((item) => (
        <NavLink
          key={item.path}
          to={item.path}
          className={({ isActive }) =>
            `p-3 rounded-full transition-all duration-300 ${
              isActive ? 'bg-accent-cyan/10 text-accent-cyan' : 'text-slate-400'
            }`
          }
        >
          <item.icon className="w-6 h-6" />
        </NavLink>
      ))}
    </nav>
  );
};

export default BottomNav;
