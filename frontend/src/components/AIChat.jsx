import React, { useState } from 'react';
import api from '../utils/api';

const AIChat = () => {
  const [input, setInput] = useState('');
  const [response, setResponse] = useState('');
  const [loading, setLoading] = useState(false);

  const askAI = async () => {
    if (!input.trim()) return;
    setLoading(true);
    try {
      const res = await api.post('/ask-ai', { prompt: input });
      setResponse(res.data.response);
    } catch (err) {
      setResponse("Service temporarily unavailable");
    }
    setLoading(false);
  };

  return (
    <div className="bg-white/5 border border-white/10 p-6 rounded-2xl h-full flex flex-col">
      <h3 className="text-lg font-bold mb-4">AstraCrowd Assistant</h3>
      <div className="flex gap-2 mb-4">
        <input 
          className="flex-1 bg-black/50 border border-white/10 px-4 py-2 rounded-lg text-white"
          placeholder="Ask about exits, food, or safety..."
          aria-label="Ask your question to the AI assistant"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && askAI()}
        />
        <button 
          onClick={askAI}
          aria-label="Send question"
          className="bg-brand-accent text-black px-6 py-2 rounded-lg font-bold hover:bg-white transition-colors"
          disabled={loading}
        >
          {loading ? '...' : 'Ask'}
        </button>
      </div>
      <div 
        className="flex-1 bg-black/30 rounded-xl p-4 min-h-[100px] text-sm overflow-y-auto"
        aria-live="polite"
      >
        {response ? (
          <div className="space-y-2">
            <p className="text-blue-400 font-bold text-[10px] uppercase tracking-widest">AI Response</p>
            <p className="text-gray-200 leading-relaxed">{response}</p>
          </div>
        ) : (
          <p className="text-gray-500 italic">Ready to assist with stadium info and safety...</p>
        )}
      </div>
    </div>
  );
};

export default AIChat;
