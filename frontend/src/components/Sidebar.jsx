import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Map, MessageSquare, AlertTriangle, Settings, Zap } from 'lucide-react';
import { motion } from 'framer-motion';

const Sidebar = () => {
  const menuItems = [
    { name: 'Dashboard', icon: <LayoutDashboard size={20} />, path: '/' },
    { name: 'Crowd Map', icon: <Map size={20} />, path: '/map' },
    { name: 'AI Assistant', icon: <MessageSquare size={20} />, path: '/assistant' },
    { name: 'Emergencies', icon: <AlertTriangle size={20} />, path: '/alerts' },
  ];

  return (
    <div className="w-64 border-r border-brand-border bg-brand-dark flex flex-col">
      <div className="p-6 flex items-center gap-3">
        <div className="w-10 h-10 bg-brand-accent rounded-lg flex items-center justify-center glow-bg">
          <Zap className="text-black fill-black" size={24} />
        </div>
        <h1 className="text-xl font-bold tracking-tight">AstraCrowd <span className="text-brand-accent">AI</span></h1>
      </div>

      <nav className="flex-1 px-4 mt-4">
        <ul className="space-y-2">
          {menuItems.map((item) => (
            <li key={item.name}>
              <NavLink
                to={item.path}
                className={({ isActive }) =>
                  `flex items-center gap-3 p-3 rounded-xl transition-all duration-300 ${
                    isActive
                      ? 'bg-brand-accent/10 text-brand-accent border-l-4 border-brand-accent'
                      : 'hover:bg-brand-surface text-gray-400 hover:text-white'
                  }`
                }
              >
                {item.icon}
                <span className="font-medium">{item.name}</span>
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      <div className="p-4 border-t border-brand-border">
        <div className="bg-brand-surface rounded-2xl p-4 glass-card border-none">
          <p className="text-xs text-gray-400 mb-1">System Status</p>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
            <span className="text-sm font-semibold tracking-wide">Live Simulation Active</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
