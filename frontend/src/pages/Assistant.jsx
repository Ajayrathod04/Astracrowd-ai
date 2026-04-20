import { useState, useRef, useEffect } from 'react';
import axios from 'axios';
import { Send, Bot, User, Zap, Sparkles, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Assistant = () => {
  const [messages, setMessages] = useState([
    { role: 'assistant', content: 'AstraCrowd AI online. How can I assist with venue intelligence today?', timestamp: new Date() }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    const userMsg = { role: 'user', content: input, timestamp: new Date() };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    try {
      const res = await axios.post('http://localhost:5000/api/predict', { prompt: input });
      const aiMsg = { 
        role: 'assistant', 
        content: res.data.prediction, 
        actions: res.data.recommendedActions,
        risk: res.data.riskLevel,
        timestamp: new Date() 
      };
      setMessages(prev => [...prev, aiMsg]);
    } catch (err) {
      setMessages(prev => [...prev, { role: 'assistant', content: 'Error: Could not reach intelligence cloud. Check your connection.', isError: true, timestamp: new Date() }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="h-full flex flex-col max-w-4xl mx-auto">
      <div className="mb-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
           <div className="w-12 h-12 bg-brand-accent/20 rounded-2xl flex items-center justify-center text-brand-accent">
              <Sparkles size={28} />
           </div>
           <div>
              <h2 className="text-2xl font-bold">AstraAI <span className="text-brand-accent italic">Assistant</span></h2>
              <p className="text-xs text-gray-400">Powered by Gemini 1.5 Flash • Venue Intelligence Model v2.4</p>
           </div>
        </div>
        <div className="px-3 py-1 bg-green-500/10 border border-green-500/20 rounded-full flex items-center gap-2">
           <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
           <span className="text-[10px] font-bold text-green-500">QUANTUM LINK STABLE</span>
        </div>
      </div>

      <div className="flex-1 glass-card overflow-hidden flex flex-col mb-4">
        <div 
          ref={scrollRef}
          className="flex-1 overflow-y-auto p-6 space-y-6 scroll-smooth"
        >
          <AnimatePresence initial={false}>
            {messages.map((msg, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: msg.role === 'user' ? 20 : -20 }}
                animate={{ opacity: 1, x: 0 }}
                className={`flex gap-4 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}
              >
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${msg.role === 'user' ? 'bg-brand-accent text-black' : 'bg-brand-surface border border-brand-border text-brand-accent'}`}>
                  {msg.role === 'user' ? <User size={20} /> : <Bot size={20} />}
                </div>
                <div className={`max-w-[80%] space-y-3 ${msg.role === 'user' ? 'text-right' : ''}`}>
                  <div className={`inline-block p-4 rounded-2xl text-sm leading-relaxed ${msg.role === 'user' ? 'bg-brand-accent/10 border border-brand-accent/20 text-white' : 'bg-brand-surface border border-brand-border text-gray-200'}`}>
                     {msg.content}
                  </div>
                  
                  {msg.actions && (
                    <div className="grid grid-cols-1 gap-2 mt-2">
                       <p className="text-[10px] text-gray-500 uppercase font-bold tracking-widest text-left">Recommended Protocols</p>
                       {msg.actions.map((action, i) => (
                         <div key={i} className="flex items-center gap-2 text-xs bg-brand-dark/50 border border-brand-border p-2 rounded-lg text-left">
                           <Zap size={12} className="text-brand-accent" />
                           {action}
                         </div>
                       ))}
                    </div>
                  )}

                  <p className="text-[10px] text-gray-500 uppercase font-bold tracking-tighter">
                    {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
          {loading && (
            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-xl bg-brand-surface border border-brand-border flex items-center justify-center">
                 <Loader2 size={18} className="text-brand-accent animate-spin" />
              </div>
              <div className="bg-brand-surface border border-brand-border p-4 rounded-2xl">
                 <span className="text-sm italic text-gray-500">Synthesizing prediction models...</span>
              </div>
            </div>
          )}
        </div>

        <div className="p-4 bg-brand-dark border-t border-brand-border">
          <form onSubmit={handleSend} className="flex gap-4">
            <input 
              type="text" 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask AstraAI for route optimization, risk analysis, or crowd metrics..."
              className="flex-1 bg-brand-surface border border-brand-border rounded-xl px-5 py-3 text-sm focus:outline-none focus:border-brand-accent/50 transition-all placeholder:text-gray-600"
            />
            <button 
              type="submit"
              disabled={loading}
              className="bg-brand-accent text-black p-3 rounded-xl hover:brightness-110 active:scale-95 transition-all disabled:opacity-50"
            >
              <Send size={20} />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Assistant;
