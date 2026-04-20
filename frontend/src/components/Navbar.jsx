import { Bell, Search, User, Globe } from 'lucide-react';

const Navbar = () => {
  return (
    <header className="h-20 glass-nav flex items-center justify-between px-8 z-10">
      <div className="flex items-center gap-4 bg-brand-surface rounded-full px-4 py-2 border border-brand-border flex-1 max-w-md">
        <Search size={18} className="text-gray-400" />
        <input 
          type="text" 
          placeholder="Search zones, routes, or alerts..." 
          className="bg-transparent border-none outline-none text-sm w-full text-white placeholder:text-gray-500"
        />
      </div>

      <div className="flex items-center gap-6">
        <button className="relative p-2 text-gray-400 hover:text-brand-accent transition-colors">
          <Bell size={22} />
          <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-brand-dark"></span>
        </button>
        <div className="flex items-center gap-3 pl-6 border-l border-brand-border">
          <div className="text-right">
            <p className="text-sm font-semibold">Admin Terminal</p>
            <p className="text-xs text-gray-400">Venue Manager</p>
          </div>
          <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-brand-accent to-blue-600 flex items-center justify-center border border-white/10 overflow-hidden">
            <User size={20} className="text-white" />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
