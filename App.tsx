import React, { useState } from 'react';
import { ViewState, LogEntry } from './types';
import { saveLog } from './services/storage';

// Views
import Home from './views/Home';
import Timer from './views/Timer';
import LogForm from './views/LogForm';
import Result from './views/Result';
import Dashboard from './views/Dashboard';
import NavBar from './components/NavBar';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewState>('home');
  const [sessionDuration, setSessionDuration] = useState(0);

  const handleStart = () => {
    setCurrentView('timer');
  };

  const handleTimerFinish = (duration: number) => {
    setSessionDuration(duration);
    setCurrentView('log');
  };

  const handleLogSave = (log: LogEntry) => {
    saveLog(log);
    setCurrentView('result');
  };

  const handleResultDone = () => {
    setCurrentView('home');
  };

  const renderView = () => {
    switch (currentView) {
      case 'home':
        return <Home onStart={handleStart} />;
      case 'timer':
        return <Timer onFinish={handleTimerFinish} />;
      case 'log':
        return <LogForm duration={sessionDuration} onSave={handleLogSave} />;
      case 'result':
        return <Result onHome={handleResultDone} />;
      case 'dashboard':
        return <Dashboard />;
      default:
        return <Home onStart={handleStart} />;
    }
  };

  return (
    <div className="w-full h-screen max-w-md mx-auto bg-cream relative shadow-2xl overflow-hidden font-sans text-text">
      {renderView()}
      <NavBar currentView={currentView} onChangeView={setCurrentView} />
    </div>
  );
};

export default App;
