import { useState, useEffect } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';
import { MapPin, Info, AlertTriangle, TrendingUp, TrendingDown } from 'lucide-react';

const CrowdMap = () => {
  const [zones, setZones] = useState([]);
  const [selectedZone, setSelectedZone] = useState(null);

  useEffect(() => {
    const fetchZones = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/metrics');
        setZones(res.data.zones);
        if (!selectedZone) setSelectedZone(res.data.zones[0]);
      } catch (err) {
        console.error(err);
      }
    };
    fetchZones();
    const interval = setInterval(fetchZones, 5000);
    return () => clearInterval(interval);
  }, [selectedZone]);

  const getHeatColor = (count, capacity) => {
    const ratio = count / capacity;
    if (ratio > 0.8) return 'bg-red-500/40 border-red-500 shadow-[0_0_20px_rgba(239,68,68,0.3)]';
    if (ratio > 0.5) return 'bg-yellow-500/30 border-yellow-500 shadow-[0_0_15px_rgba(234,179,8,0.2)]';
    return 'bg-brand-accent/20 border-brand-accent shadow-[0_0_15px_rgba(0,242,255,0.2)]';
  };

  return (
    <div className="h-full flex flex-col gap-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Crowd <span className="text-brand-accent italic">Heatmap</span></h2>
          <p className="text-gray-400 mt-1">Spatial distribution of density across the facility</p>
        </div>
        <div className="flex gap-4">
          <div className="flex items-center gap-2 text-xs">
            <span className="w-3 h-3 bg-brand-accent/40 rounded-full"></span> Low
            <span className="w-3 h-3 bg-yellow-500/40 rounded-full ml-2"></span> Medium
            <span className="w-3 h-3 bg-red-500/40 rounded-full ml-2"></span> High Risk
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 flex-1">
        {/* Simulation Grid */}
        <div className="lg:col-span-3 glass-card p-4 relative overflow-hidden flex items-center justify-center bg-gray-900/50">
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#00f2ff_1px,transparent_1px)] [background-size:20px_20px]"></div>
          
          <div className="relative w-full max-w-4xl h-[500px] border-2 border-brand-border rounded-3xl p-8 flex flex-wrap gap-8 items-center justify-center">
             {/* Main Hub Zone */}
             {zones.map((zone, idx) => (
                <motion.div
                  key={zone.id}
                  onClick={() => setSelectedZone(zone)}
                  layoutId={zone.id}
                  transition={{ type: 'spring', damping: 20 }}
                  className={`cursor-pointer w-48 h-48 rounded-full border-2 p-4 flex flex-col items-center justify-center text-center transition-all duration-500 ${getHeatColor(zone.count, zone.capacity)} ${selectedZone?.id === zone.id ? 'ring-4 ring-white/20' : ''}`}
                >
                   <MapPin size={24} className="mb-2" />
                   <h4 className="font-bold text-sm">{zone.name}</h4>
                   <p className="text-2xl font-black mt-1">{(zone.count/zone.capacity * 100).toFixed(0)}%</p>
                   <div className="flex items-center gap-1 mt-1 text-[10px] opacity-80 uppercase font-bold tracking-widest">
                     {zone.trend === 'increasing' ? <TrendingUp size={10} /> : <TrendingDown size={10} />}
                     {zone.trend}
                   </div>
                </motion.div>
             ))}
          </div>

          <div className="absolute bottom-6 left-6 text-xs text-gray-500 flex flex-col gap-1">
             <p>SYSTEM RESOLUTION: 4K SPATIAL SCAN</p>
             <p>LATENCY: 8MS</p>
             <p>ENGINE: ASTRACROWD-DT72</p>
          </div>
        </div>

        {/* Sidebar Info */}
        <div className="space-y-6">
          <div className="glass-card p-6">
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
              <Info size={20} className="text-brand-accent" />
              Zone Details
            </h3>
            {selectedZone ? (
              <div className="space-y-4">
                <div>
                  <label className="text-xs text-gray-500 uppercase font-bold tracking-widest">Identifier</label>
                  <p className="font-mono text-brand-accent">{selectedZone.id}</p>
                </div>
                <div>
                  <label className="text-xs text-gray-500 uppercase font-bold tracking-widest">Zone Capacity</label>
                  <div className="flex justify-between mt-1">
                    <span>{selectedZone.count.toLocaleString()}</span>
                    <span className="text-gray-500">of {selectedZone.capacity.toLocaleString()}</span>
                  </div>
                  <div className="w-full bg-white/5 h-2 rounded-full mt-2 overflow-hidden">
                    <div 
                      className={`h-full transition-all duration-500 ${selectedZone.count/selectedZone.capacity > 0.8 ? 'bg-red-500' : 'bg-brand-accent'}`}
                      style={{ width: `${(selectedZone.count/selectedZone.capacity * 100)}%` }}
                    />
                  </div>
                </div>
                <div className="pt-2">
                   <p className="text-sm font-medium">Risk Assessment: <span className={selectedZone.risk === 'high' ? 'text-red-500' : 'text-green-500'}>{selectedZone.risk.toUpperCase()}</span></p>
                </div>
              </div>
            ) : (
              <p className="text-gray-500 italic">Select a zone on the map to view data</p>
            )}
          </div>

          <div className="glass-card p-6 border-l-4 border-l-yellow-500 bg-yellow-500/5">
             <div className="flex gap-3">
               <AlertTriangle className="text-yellow-500 shrink-0" size={24} />
               <div>
                  <h4 className="font-bold text-sm">Adaptive Routing Active</h4>
                  <p className="text-xs text-gray-400 mt-1">Gate 4 traffic redirected to South Corridor due to peak density.</p>
               </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CrowdMap;
