import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Map, MessageSquare, AlertTriangle, Settings, Zap, ShieldCheck } from 'lucide-react';
import { motion } from 'framer-motion';

const Sidebar = () => {
  const menuItems = [
    { name: 'Dashboard', icon: <LayoutDashboard size={20} />, path: '/' },
    { name: 'Crowd Map', icon: <Map size={20} />, path: '/map' },
    { name: 'AI Assistant', icon: <MessageSquare size={20} />, path: '/assistant' },
    { name: 'Emergencies', icon: <AlertTriangle size={20} />, path: '/alerts' },
  ];

  return (
    <div className="w-64 border-r border-brand-border bg-brand-dark/50 backdrop-blur-xl flex flex-col relative overflow-hidden">
      <div className="p-6 flex items-center gap-3 relative z-10">
        <motion.div 
          whileHover={{ rotate: 180 }}
          className="w-10 h-10 bg-brand-accent rounded-xl flex items-center justify-center shadow-[0_0_20px_rgba(0,242,255,0.3)]"
        >
          <Zap className="text-black fill-black" size={24} />
        </motion.div>
        <h1 className="text-xl font-black tracking-tighter uppercase italic">Astra<span className="brand-gradient">AI</span></h1>
      </div>

      <nav className="flex-1 px-4 mt-6 relative z-10">
        <ul className="space-y-3">
          {menuItems.map((item) => (
            <li key={item.name}>
              <NavLink
                to={item.path}
                className={({ isActive }) =>
                  `flex items-center gap-3 p-3.5 rounded-2xl transition-all duration-500 group ${
                    isActive
                      ? 'bg-brand-accent/10 text-brand-accent shadow-[inset_0_0_20px_rgba(0,242,255,0.05)]'
                      : 'hover:bg-white/5 text-gray-500 hover:text-white'
                  }`
                }
              >
                <div className="transition-transform duration-500 group-hover:scale-110">
                  {item.icon}
                </div>
                <span className="font-semibold text-sm tracking-wide">{item.name}</span>
                <div className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity">
                   <div className="w-1 h-1 bg-brand-accent rounded-full"></div>
                </div>
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      <div className="p-6 mt-auto relative z-10">
        <div className="glass-card p-5 border-none bg-gradient-to-br from-brand-accent/5 to-brand-secondary/5">
          <div className="flex items-center justify-between mb-3">
            <p className="text-[10px] text-gray-500 uppercase font-black tracking-[0.2em]">Quantum State</p>
            <ShieldCheck size={14} className="text-brand-accent" />
          </div>
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="w-3 h-3 rounded-full bg-brand-accent animate-ping absolute opacity-40"></div>
              <div className="w-3 h-3 rounded-full bg-brand-accent"></div>
            </div>
            <span className="text-xs font-bold tracking-tight">System Secured</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
