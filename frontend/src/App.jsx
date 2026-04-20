import { Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import CrowdMap from './pages/CrowdMap';
import Assistant from './pages/Assistant';
import { motion, AnimatePresence } from 'framer-motion';

function App() {
  return (
    <div className="flex h-screen bg-brand-dark text-white overflow-hidden">
      <Sidebar />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        <Navbar />
        
        <main className="flex-1 overflow-y-auto p-6">
          <AnimatePresence mode="wait">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/map" element={<CrowdMap />} />
              <Route path="/assistant" element={<Assistant />} />
            </Routes>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}

export default App;
