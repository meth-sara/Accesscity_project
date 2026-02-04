
import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Map, Camera, AlertTriangle, Shield, Settings } from 'lucide-react';
import { useAccessibility } from '../context/AccessibilityContext';
import { VoiceButton } from './VoiceButton';

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { isHighContrast, toggleHighContrast } = useAccessibility();
  const location = useLocation();

  const navItems = [
    { path: '/', label: 'Map', icon: Map },
    { path: '/camera', label: 'AI Eye', icon: Camera },
    { path: '/report', label: 'Report', icon: AlertTriangle },
    { path: '/guardian', label: 'Guardian', icon: Shield },
  ];

  return (
    <div className={`h-screen flex flex-col ${isHighContrast ? 'bg-[#121212]' : 'bg-gray-100'} text-white`}>
      {/* Top Header */}
      <header className="p-4 flex justify-between items-center border-b border-gray-800 bg-[#121212] z-50">
        <h1 className="text-2xl font-bold text-[#3b82f6]">AccessCity</h1>
        <VoiceButton
          label={isHighContrast ? "Switch to Standard View" : "Switch to High Contrast"}
          variant="outline"
          onClick={toggleHighContrast}
          className="py-2 px-4 text-sm"
        >
          <Settings size={20} />
        </VoiceButton>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 overflow-hidden relative">
        {children}
      </main>

      {/* Accessible Bottom Navigation */}
      <nav className="h-24 bg-[#121212] border-t border-gray-800 flex justify-around items-center px-2 z-50">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex flex-col items-center justify-center w-full h-full gap-1 transition-colors ${
                isActive ? 'text-[#3b82f6]' : 'text-gray-400'
              }`}
              aria-label={item.label}
            >
              <item.icon size={32} strokeWidth={isActive ? 3 : 2} />
              <span className="text-xs font-bold uppercase tracking-wider">{item.label}</span>
              {isActive && <div className="w-1.5 h-1.5 bg-[#3b82f6] rounded-full mt-1" />}
            </Link>
          );
        })}
      </nav>
    </div>
  );
};
