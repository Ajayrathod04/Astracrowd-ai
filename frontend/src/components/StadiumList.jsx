import React, { useEffect, useState } from 'react';
import api from '../utils/api';

const StadiumList = () => {
  const [stadiums, setStadiums] = useState([]);
  const [error, setError] = useState(false);

  useEffect(() => {
    api.get('/stadiums')
      .then(res => setStadiums(res.data))
      .catch(() => setError(true));
  }, []);

  if (error) return <p className="text-red-500" role="alert">Service temporarily unavailable</p>;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
      {stadiums.length === 0 && !error ? (
        <div className="col-span-2 text-center text-gray-500">Loading stadium data...</div>
      ) : (
        stadiums.map((s, i) => (
          <div 
            key={i} 
            className="bg-white/5 border border-white/10 p-4 rounded-xl"
            aria-label={`Stadium: ${s.name} in ${s.city}, capacity ${s.capacity.toLocaleString()}`}
          >
            <h4 className="font-bold text-brand-accent">{s.name}</h4>
            <p className="text-sm text-gray-400">{s.city} • Cap: {s.capacity.toLocaleString()}</p>
          </div>
        ))
      )}
    </div>
  );
};

export default StadiumList;
