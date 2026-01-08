import React, { useEffect, useState } from 'react';
import { FUN_FACTS } from '../constants';

interface ResultProps {
  onHome: () => void;
}

const Result: React.FC<ResultProps> = ({ onHome }) => {
  const [randomFact, setRandomFact] = useState('');
  const [weightLost, setWeightLost] = useState(0);

  useEffect(() => {
    // Pick random fact
    const fact = FUN_FACTS[Math.floor(Math.random() * FUN_FACTS.length)].text;
    setRandomFact(fact);
    // Random "weight" between 100g and 400g
    setWeightLost(Math.floor(Math.random() * 300) + 100);
  }, []);

  return (
    <div className="h-full flex flex-col items-center justify-center bg-sky p-6">
      <div className="w-full max-w-sm bg-white rounded-[40px] shadow-xl p-8 text-center space-y-6 transform transition-all animate-in zoom-in duration-500">
        
        <div className="w-20 h-20 bg-green-100 text-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
          </svg>
        </div>

        <div>
          <h2 className="text-2xl font-bold text-text mb-1">Great Job!</h2>
          <p className="text-primary font-medium">You lost ~{weightLost}g</p>
        </div>

        <div className="bg-gray-50 p-4 rounded-2xl border border-dashed border-gray-200">
          <p className="text-sm text-gray-500 leading-relaxed italic">
            "{randomFact}"
          </p>
        </div>

        <button
          onClick={onHome}
          className="w-full py-4 bg-text text-white rounded-2xl font-bold shadow-lg active:scale-95 transition-transform"
        >
          Return Home
        </button>
      </div>
    </div>
  );
};

export default Result;
