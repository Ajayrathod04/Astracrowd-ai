import { motion } from 'framer-motion';
import { ArrowUpRight, ArrowDownRight, Activity } from 'lucide-react';

const MetricCard = ({ title, value, icon, trend, unit, status }) => {
  const isPositive = trend === 'up';

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ y: -5 }}
      className="glass-card p-6 flex flex-col gap-6 group relative overflow-hidden"
    >
      <div className="absolute top-0 right-0 w-24 h-24 bg-brand-accent/5 rounded-full blur-3xl -mr-10 -mt-10 group-hover:bg-brand-accent/10 transition-colors"></div>
      
      <div className="flex justify-between items-start relative z-10">
        <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center text-brand-accent border border-white/5 group-hover:border-brand-accent/30 transition-all">
          {icon}
        </div>
        <div className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-black tracking-tighter ${isPositive ? 'bg-green-500/10 text-green-500' : 'bg-red-500/10 text-red-500'}`}>
          {isPositive ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
          {isPositive ? '+5.2%' : '-2.4%'}
        </div>
      </div>

      <div className="relative z-10">
        <h3 className="text-gray-500 text-[10px] uppercase font-black tracking-[0.2em] mb-2">{title}</h3>
        <div className="flex items-baseline gap-2">
          <span className="text-4xl font-black tracking-tighter brand-gradient">{value}</span>
          {unit && <span className="text-gray-500 text-xs font-bold">{unit}</span>}
        </div>
      </div>

      <div className="pt-4 border-t border-white/5 flex items-center justify-between relative z-10">
        <div className="flex items-center gap-2">
           <div className={`w-1.5 h-1.5 rounded-full ${status === 'Attention' || status === 'Critical' ? 'bg-red-500 animate-pulse' : 'bg-green-500'}`}></div>
           <span className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">{status || 'Nominal'}</span>
        </div>
        <Activity size={14} className="text-white/10 group-hover:text-brand-accent/30 transition-colors" />
      </div>
    </motion.div>
  );
};

export default MetricCard;
