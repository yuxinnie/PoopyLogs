import React, { useEffect, useState } from 'react';
import { ZEN_FACTS } from '../constants';

interface TimerProps {
  onFinish: (duration: number) => void;
}

const Timer: React.FC<TimerProps> = ({ onFinish }) => {
  const [seconds, setSeconds] = useState(0);
  const [currentFact, setCurrentFact] = useState(ZEN_FACTS[0].text);
  const [showExitPrompt, setShowExitPrompt] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setSeconds((s) => s + 1);
    }, 1000);

    // Rotate facts every 10 seconds
    const factInterval = setInterval(() => {
      const randomIndex = Math.floor(Math.random() * ZEN_FACTS.length);
      setCurrentFact(ZEN_FACTS[randomIndex].text);
    }, 10000);

    return () => {
      clearInterval(interval);
      clearInterval(factInterval);
    };
  }, []);

  const formatTime = (totalSeconds: number) => {
    const m = Math.floor(totalSeconds / 60);
    const s = totalSeconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const handleManualFinish = () => {
    setShowExitPrompt(true);
  };

  const confirmFinish = () => {
     if (navigator.vibrate) navigator.vibrate(50);
     onFinish(seconds);
  };

  return (
    <div className="h-full w-full bg-mint flex flex-col items-center justify-center relative overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute top-0 left-0 w-full h-full opacity-30 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-white rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-1/3 right-1/4 w-40 h-40 bg-blue-100 rounded-full blur-3xl animate-float" style={{ animationDelay: '1s' }}></div>
      </div>

      <div className="z-10 text-center space-y-12 w-full max-w-md px-6">
        
        {/* Animated Icon */}
        <div className="flex justify-center">
            <div className="w-24 h-24 bg-white/40 rounded-full flex items-center justify-center animate-bounce-gentle backdrop-blur-md">
                <span className="text-4xl">💧</span>
            </div>
        </div>

        {/* Timer */}
        <div className="font-mono text-6xl text-text/80 font-light tracking-widest">
          {formatTime(seconds)}
        </div>

        {/* Zen Fact */}
        <div className="h-20 flex items-center justify-center">
          <p className="text-lg text-text/60 italic transition-opacity duration-500 animate-[breathe_6s_ease-in-out_infinite]">
            "{currentFact}"
          </p>
        </div>

        {/* Controls */}
        {!showExitPrompt ? (
          <div className="space-y-4">
             <button 
                onClick={handleManualFinish}
                className="bg-white/80 hover:bg-white text-text font-semibold py-4 px-12 rounded-full shadow-lg backdrop-blur-sm transition-all active:scale-95"
            >
                Done
            </button>
            <p className="text-xs text-text/40">
                Stand up to auto-finish (Simulated)
            </p>
          </div>
        ) : (
          <div className="bg-white/90 p-6 rounded-3xl shadow-xl space-y-4 animate-in fade-in zoom-in duration-300">
            <p className="font-semibold text-lg text-text">Have you finished your business?</p>
            <div className="flex gap-4 justify-center">
                <button 
                    onClick={() => setShowExitPrompt(false)}
                    className="px-6 py-3 rounded-2xl bg-gray-100 text-gray-500 font-medium"
                >
                    Not yet
                </button>
                <button 
                    onClick={confirmFinish}
                    className="px-6 py-3 rounded-2xl bg-primary text-white font-bold shadow-md shadow-primary/30"
                >
                    Yes, Finished!
                </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Timer;
