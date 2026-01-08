import React, { useEffect, useState } from 'react';
import { getLastLog } from '../services/storage';
import { LogEntry } from '../types';
import { formatDistanceToNow } from 'date-fns';

interface HomeProps {
  onStart: () => void;
}

const Home: React.FC<HomeProps> = ({ onStart }) => {
  const [lastLog, setLastLog] = useState<LogEntry | null>(null);

  useEffect(() => {
    setLastLog(getLastLog());
  }, []);

  return (
    <div className="flex flex-col items-center justify-between h-full py-12 px-6">
      <div className="text-center mt-8 space-y-2">
        <h1 className="text-2xl font-bold text-text">Good Morning</h1>
        <p className="text-text/70">Ready to let go of some burdens?</p>
      </div>

      <div className="relative flex items-center justify-center">
        {/* Ripple Effect Layers */}
        <div className="absolute w-72 h-72 bg-sky-200/30 rounded-full animate-[breathe_4s_ease-in-out_infinite]" />
        <div className="absolute w-60 h-60 bg-sky-300/30 rounded-full animate-[breathe_3s_ease-in-out_infinite_0.5s]" />
        
        <button
          onClick={onStart}
          className="relative w-48 h-48 bg-sky text-text font-bold text-xl rounded-full shadow-xl shadow-sky-200 border-4 border-white flex flex-col items-center justify-center transition-transform active:scale-95 active:shadow-inner z-10"
        >
          <span className="text-3xl mb-1">💩</span>
          Start
        </button>
      </div>

      <div className="mb-20 text-center">
        {lastLog ? (
          <div className="bg-white/60 backdrop-blur-sm px-6 py-3 rounded-2xl shadow-sm">
            <p className="text-sm text-gray-500">Last detox</p>
            <p className="text-lg font-semibold text-text">
              {formatDistanceToNow(lastLog.timestamp, { addSuffix: true })}
            </p>
          </div>
        ) : (
          <div className="bg-white/60 backdrop-blur-sm px-6 py-3 rounded-2xl shadow-sm">
            <p className="text-sm text-text/60">Your journey starts today.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;
