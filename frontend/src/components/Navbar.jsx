import { Bell, Search, User, Globe, ChevronDown } from 'lucide-react';

const Navbar = () => {
  return (
    <header className="h-24 glass-nav flex items-center justify-between px-10 z-20">
      <div className="flex items-center gap-4 bg-white/5 rounded-2xl px-5 py-3 border border-white/5 flex-1 max-w-lg transition-all focus-within:border-brand-accent/30 focus-within:bg-white/10 group">
        <Search size={18} className="text-gray-500 group-focus-within:text-brand-accent transition-colors" />
        <input 
          type="text" 
          placeholder="Search Digital Twin nodes or active alerts..." 
          className="bg-transparent border-none outline-none text-sm w-full text-white placeholder:text-gray-500 font-medium"
        />
        <div className="hidden md:flex items-center gap-1 bg-white/10 px-2 py-0.5 rounded text-[10px] font-bold text-gray-400">
           <span>/</span>
           <span>K</span>
        </div>
      </div>

      <div className="flex items-center gap-8">
        <div className="hidden lg:flex items-center gap-6 text-xs font-bold uppercase tracking-widest text-gray-500">
           <span className="hover:text-brand-accent cursor-pointer transition-colors">Documentation</span>
           <span className="hover:text-brand-accent cursor-pointer transition-colors">API Keys</span>
        </div>

        <button className="relative p-2.5 bg-white/5 rounded-xl text-gray-400 hover:text-brand-accent transition-all hover:bg-white/10">
          <Bell size={20} />
          <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-brand-dark animate-pulse"></span>
        </button>

        <div className="flex items-center gap-4 pl-8 border-l border-white/10">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-bold tracking-tight">Ajay Rathod</p>
            <p className="text-[10px] text-brand-accent font-black uppercase tracking-tighter">Super Admin</p>
          </div>
          <div className="flex items-center gap-2 group cursor-pointer">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-brand-accent/20 to-brand-secondary/20 flex items-center justify-center border border-brand-border group-hover:border-brand-accent/30 transition-all overflow-hidden shimmer">
              <User size={22} className="text-brand-accent" />
            </div>
            <ChevronDown size={14} className="text-gray-500 group-hover:text-white transition-colors" />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
