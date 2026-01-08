import React, { useEffect, useState } from 'react';
import { getLogs } from '../services/storage';
import { LogEntry } from '../types';
import { BarChart, Bar, XAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { startOfWeek, endOfWeek, eachDayOfInterval, format, isSameDay, subDays } from 'date-fns';

const Dashboard: React.FC = () => {
  const [logs, setLogs] = useState<LogEntry[]>([]);

  useEffect(() => {
    setLogs(getLogs());
  }, []);

  // Prepare Heatmap Data (Last 14 days)
  const today = new Date();
  const days = eachDayOfInterval({
    start: subDays(today, 13),
    end: today,
  });

  // Prepare Weekly Chart Data
  const currentWeekStart = startOfWeek(today, { weekStartsOn: 1 });
  const currentWeekEnd = endOfWeek(today, { weekStartsOn: 1 });
  const weekDays = eachDayOfInterval({ start: currentWeekStart, end: currentWeekEnd });

  const chartData = weekDays.map(day => {
    const dayLogs = logs.filter(l => isSameDay(new Date(l.timestamp), day));
    const totalDuration = dayLogs.reduce((acc, curr) => acc + curr.durationSeconds, 0);
    return {
      day: format(day, 'EEE'),
      minutes: Math.round(totalDuration / 60),
    };
  });

  return (
    <div className="h-full pt-10 px-6 pb-24 overflow-y-auto bg-cream no-scrollbar">
      <h2 className="text-2xl font-bold text-text mb-6">Your Rhythm</h2>

      {/* Heatmap Card */}
      <div className="bg-white rounded-3xl p-6 shadow-sm mb-6">
        <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-4">Consistency (14 Days)</h3>
        <div className="grid grid-cols-7 gap-2">
          {days.map((day, idx) => {
            const dayLogs = logs.filter(l => isSameDay(new Date(l.timestamp), day));
            const count = dayLogs.length;
            let bgClass = 'bg-gray-100'; // No log
            if (count === 1) bgClass = 'bg-sky-200';
            if (count > 1) bgClass = 'bg-primary';
            
            return (
              <div key={idx} className="flex flex-col items-center gap-1">
                <div 
                  className={`w-full aspect-square rounded-lg ${bgClass} transition-colors duration-300`}
                  title={`${format(day, 'MMM d')}: ${count} logs`}
                />
                <span className="text-[10px] text-gray-300 font-mono">{format(day, 'd')}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Duration Chart */}
      <div className="bg-white rounded-3xl p-6 shadow-sm mb-6">
        <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-4">Time Spent (Mins)</h3>
        <div className="h-40 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData}>
              <XAxis 
                dataKey="day" 
                axisLine={false} 
                tickLine={false} 
                tick={{ fill: '#9CA3AF', fontSize: 12 }} 
                dy={10}
              />
              <Tooltip 
                cursor={{ fill: '#F3F4F6', radius: 4 }}
                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
              />
              <Bar dataKey="minutes" radius={[6, 6, 6, 6]} barSize={20}>
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.minutes > 15 ? '#EF9A9A' : '#81D4FA'} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Health Tip */}
      <div className="bg-mint p-6 rounded-3xl border border-green-100">
         <div className="flex items-start gap-4">
            <span className="text-2xl">🌿</span>
            <div>
                <h4 className="font-bold text-green-800 text-sm mb-1">Gut Health Tip</h4>
                <p className="text-xs text-green-700 leading-relaxed">
                    Consistent logs help track digestive health. If you see too many "pebbles", try drinking more water today!
                </p>
            </div>
         </div>
      </div>
    </div>
  );
};

export default Dashboard;
