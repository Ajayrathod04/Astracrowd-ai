import { motion } from 'framer-motion';
import { ArrowUpRight, ArrowDownRight } from 'lucide-react';

const MetricCard = ({ title, value, icon, trend, unit, status }) => {
  const isPositive = trend === 'up';

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-card p-6 flex flex-col gap-4"
    >
      <div className="flex justify-between items-start">
        <div className="p-3 bg-brand-accent/10 rounded-xl text-brand-accent">
          {icon}
        </div>
        <div className={`flex items-center gap-1 text-sm font-medium ${isPositive ? 'text-green-500' : 'text-red-500'}`}>
          {isPositive ? <ArrowUpRight size={16} /> : <ArrowDownRight size={16} />}
          {isPositive ? '+5.2%' : '-2.4%'}
        </div>
      </div>

      <div>
        <h3 className="text-gray-400 text-sm font-medium mb-1 uppercase tracking-wider">{title}</h3>
        <div className="flex items-baseline gap-2">
          <span className="text-3xl font-bold tracking-tight">{value}</span>
          {unit && <span className="text-gray-500 text-sm">{unit}</span>}
        </div>
      </div>

      {status && (
        <div className="pt-4 border-t border-brand-border flex items-center gap-2">
           <div className={`w-2 h-2 rounded-full ${status === 'Critical' ? 'bg-red-500' : 'bg-green-500'}`}></div>
           <span className="text-xs text-gray-500">Status: {status}</span>
        </div>
      )}
    </motion.div>
  );
};

export default MetricCard;
