
import React, { useState, useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

export const EnergySavingsCalculator: React.FC = () => {
  const [currentUsage, setCurrentUsage] = useState<number>(850); // kWh
  const [efficiency, setEfficiency] = useState<number>(25); // 25% improvement

  const data = useMemo(() => {
    // Nairobi Commercial Rates approx KSh 22 per kWh
    const rate = 22; 
    const baseline = currentUsage * 12 * rate;
    const saved = baseline * (efficiency / 100);
    const optimized = baseline - saved;

    return [
      { name: 'Current (KSh)', value: baseline, color: '#f59e0b' },
      { name: 'Optimized (KSh)', value: optimized, color: '#0ea5e9' },
    ];
  }, [currentUsage, efficiency]);

  return (
    <div className="bg-slate-900 p-8 rounded-[36px] border border-white/5 text-white shadow-2xl">
      <h3 className="text-2xl font-bold mb-8 flex items-center gap-3">
        <span className="text-sky-400">⚡</span> Energy Yield Optimizer
      </h3>
      <div className="space-y-10">
        <div>
          <div className="flex justify-between items-end mb-4">
            <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">
              Monthly Consumption
            </label>
            <span className="text-2xl font-black text-sky-400 mono">{currentUsage} <span className="text-xs text-slate-500">kWh</span></span>
          </div>
          <input 
            type="range" 
            min="200" 
            max="10000" 
            value={currentUsage} 
            onChange={(e) => setCurrentUsage(Number(e.target.value))}
            className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-sky-500"
          />
        </div>

        <div>
          <div className="flex justify-between items-end mb-4">
            <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">
              Efficiency Target
            </label>
            <span className="text-2xl font-black text-amber-500 mono">{efficiency}%</span>
          </div>
          <input 
            type="range" 
            min="5" 
            max="60" 
            value={efficiency} 
            onChange={(e) => setEfficiency(Number(e.target.value))}
            className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-amber-500"
          />
        </div>

        <div className="h-48 mt-10">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} layout="vertical" margin={{ left: 0, right: 30 }}>
              <XAxis type="number" hide />
              <YAxis dataKey="name" type="category" hide />
              <Tooltip 
                cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                contentStyle={{ backgroundColor: '#0f172a', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px' }}
                itemStyle={{ color: '#fff', fontSize: '12px' }}
                formatter={(value: number) => `KSh ${value.toLocaleString()}`}
              />
              <Bar dataKey="value" radius={[0, 10, 10, 0]} barSize={32}>
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="p-6 bg-sky-500/10 border border-sky-500/20 rounded-2xl">
          <div className="text-sky-400 text-[10px] font-black uppercase tracking-[0.2em] mb-2">Projected Annual Savings</div>
          <div className="text-3xl font-black text-white mono tracking-tighter">
            KSh {(data[0].value - data[1].value).toLocaleString()}
          </div>
          <p className="text-slate-400 text-xs mt-3 leading-relaxed">
            *Estimated based on average commercial tariff in Nairobi. Individual results vary by equipment age.
          </p>
        </div>
      </div>
    </div>
  );
};
