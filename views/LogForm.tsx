import React, { useState } from 'react';
import { BristolShape, PoopColor, LogEntry } from '../types';
import { SHAPE_CONFIG, COLOR_CONFIG } from '../constants';
import { Check } from 'lucide-react';
import { v4 as uuidv4 } from 'uuid';

interface LogFormProps {
  duration: number;
  onSave: (log: LogEntry) => void;
}

const LogForm: React.FC<LogFormProps> = ({ duration, onSave }) => {
  const [selectedShape, setSelectedShape] = useState<BristolShape>(BristolShape.SmoothSausage);
  const [selectedColor, setSelectedColor] = useState<PoopColor>('brown');
  const [effort, setEffort] = useState(50); // 0-100

  const handleSave = () => {
    const newLog: LogEntry = {
      id: uuidv4(),
      timestamp: Date.now(),
      durationSeconds: duration,
      shape: selectedShape,
      color: selectedColor,
      effort: Math.round((effort / 100) * 10), // Scale to 1-10
    };
    onSave(newLog);
  };

  const getEffortLabel = (val: number) => {
    if (val < 20) return "Like magic 🪄";
    if (val < 60) return "Smooth sailing ⛵";
    if (val < 85) return "Bit of work 🏋️";
    return "Fighting demons 👹";
  };

  return (
    <div className="h-full flex flex-col pt-8 pb-6 px-6 bg-cream overflow-y-auto no-scrollbar">
      <h2 className="text-2xl font-bold text-text mb-6">Today's Results</h2>

      {/* Shapes - Horizontal Scroll */}
      <section className="mb-8">
        <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-4">Texture</h3>
        <div className="flex overflow-x-auto gap-4 pb-4 no-scrollbar -mx-6 px-6 snap-x">
          {(Object.keys(SHAPE_CONFIG) as BristolShape[]).map((shape) => (
            <button
              key={shape}
              onClick={() => setSelectedShape(shape)}
              className={`flex-shrink-0 w-32 h-40 rounded-3xl flex flex-col items-center justify-center gap-3 transition-all border-2 snap-center ${
                selectedShape === shape
                  ? 'bg-white border-primary shadow-lg scale-105'
                  : 'bg-white/40 border-transparent grayscale hover:grayscale-0'
              }`}
            >
              <div className={`text-text ${selectedShape === shape ? 'text-primary' : 'text-gray-400'}`}>
                {SHAPE_CONFIG[shape].icon}
              </div>
              <div className="text-center">
                 <span className="block font-bold text-sm text-text">{SHAPE_CONFIG[shape].label}</span>
                 <span className="block text-[10px] text-gray-400 mt-1">{SHAPE_CONFIG[shape].description}</span>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Color */}
      <section className="mb-8">
        <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-4">Color</h3>
        <div className="flex justify-between bg-white/50 p-4 rounded-3xl">
          {(Object.keys(COLOR_CONFIG) as PoopColor[]).map((color) => (
            <button
              key={color}
              onClick={() => setSelectedColor(color)}
              className="relative w-12 h-12 rounded-full shadow-sm transition-transform hover:scale-110 active:scale-90"
              style={{ backgroundColor: COLOR_CONFIG[color].hex }}
            >
              {selectedColor === color && (
                <div className="absolute inset-0 flex items-center justify-center text-white/80">
                  <Check size={20} strokeWidth={3} />
                </div>
              )}
            </button>
          ))}
        </div>
        <p className="text-center text-xs text-gray-400 mt-2">{COLOR_CONFIG[selectedColor].label}</p>
      </section>

      {/* Effort */}
      <section className="mb-10">
        <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-4">Effort</h3>
        <div className="bg-white/50 p-6 rounded-3xl">
          <input
            type="range"
            min="0"
            max="100"
            value={effort}
            onChange={(e) => setEffort(parseInt(e.target.value))}
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-primary"
          />
          <div className="mt-4 text-center font-medium text-text">
            {getEffortLabel(effort)}
          </div>
        </div>
      </section>

      <button
        onClick={handleSave}
        className="w-full bg-primary text-white text-lg font-bold py-4 rounded-3xl shadow-lg shadow-primary/30 active:scale-[0.98] transition-all mt-auto"
      >
        Save Log
      </button>
    </div>
  );
};

export default LogForm;
