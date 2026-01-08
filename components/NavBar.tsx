import React from 'react';
import { Home, BarChart2 } from 'lucide-react';
import { ViewState } from '../types';

interface NavBarProps {
  currentView: ViewState;
  onChangeView: (view: ViewState) => void;
}

const NavBar: React.FC<NavBarProps> = ({ currentView, onChangeView }) => {
  // Hide navbar during immersive states
  if (currentView === 'timer' || currentView === 'log' || currentView === 'result') return null;

  return (
    <div className="fixed bottom-6 left-1/2 transform -translate-x-1/2 bg-white/80 backdrop-blur-md shadow-lg rounded-full px-8 py-4 flex gap-12 z-50 border border-white/50">
      <button 
        onClick={() => onChangeView('home')}
        className={`flex flex-col items-center transition-colors ${currentView === 'home' ? 'text-primary' : 'text-gray-400'}`}
      >
        <Home size={28} strokeWidth={currentView === 'home' ? 2.5 : 2} />
      </button>
      <button 
        onClick={() => onChangeView('dashboard')}
        className={`flex flex-col items-center transition-colors ${currentView === 'dashboard' ? 'text-primary' : 'text-gray-400'}`}
      >
        <BarChart2 size={28} strokeWidth={currentView === 'dashboard' ? 2.5 : 2} />
      </button>
    </div>
  );
};

export default NavBar;
