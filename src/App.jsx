import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { DataProvider } from './context/DataContext';

// Components
import Sidebar from './components/Layout/Sidebar';
import BottomNav from './components/Layout/BottomNav';

// Pages
import Dashboard from './pages/Dashboard';
import Analytics from './pages/Analytics';
import Device from './pages/Device';
import Alerts from './pages/Alerts';
import Settings from './pages/Settings';

function App() {
  return (
    <Router>
      <DataProvider>
        <div className="min-h-screen bg-background bg-futuristic-grid">
          {/* Noise/Overlay for aesthetic */}
          <div className="fixed inset-0 bg-background/90 z-[-1]" />
          
          <Sidebar />
          
          <main className="lg:pl-64 min-h-screen transition-all duration-300">
            <div className="p-4 md:p-8 lg:p-12 max-w-[1600px] mx-auto">
              <Routes>
                <Route path="/" element={<Dashboard />} />
                <Route path="/analytics" element={<Analytics />} />
                <Route path="/device" element={<Device />} />
                <Route path="/alerts" element={<Alerts />} />
                <Route path="/settings" element={<Settings />} />
              </Routes>
            </div>
          </main>
          
          <BottomNav />
          
          <Toaster 
            position="top-right" 
            toastOptions={{
              duration: 4000,
              className: 'glass-card border-white/10 text-white',
            }}
          />
        </div>
      </DataProvider>
    </Router>
  );
}

export default App;
