import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import { GradingResult } from '../types';

interface Props {
  result: GradingResult;
}

export const ScoreCard: React.FC<Props> = ({ result }) => {
  const score = result.score;
  const maxScore = 15;
  const percentage = (score / maxScore) * 100;

  const data = [
    { name: 'Score', value: score },
    { name: 'Remaining', value: maxScore - score },
  ];

  let color = '#ef4444'; // red
  if (score >= 7) color = '#eab308'; // yellow
  if (score >= 10) color = '#3b82f6'; // blue
  if (score >= 12) color = '#22c55e'; // green

  return (
    <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col items-center justify-center text-center relative overflow-hidden">
       {/* Background decoration */}
       <div className={`absolute top-0 left-0 w-full h-1 ${color.replace('#', 'bg-[') + ']'}`}></div>

      <h2 className="text-lg font-medium text-slate-500 uppercase tracking-wider mb-4">Total Score</h2>
      
      <div className="relative w-48 h-48">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={80}
              startAngle={180}
              endAngle={0}
              paddingAngle={0}
              dataKey="value"
              stroke="none"
            >
              <Cell key="score" fill={color} />
              <Cell key="remaining" fill="#f1f5f9" />
            </Pie>
          </PieChart>
        </ResponsiveContainer>
        <div className="absolute inset-0 flex flex-col items-center justify-center pt-8">
          <span className="text-5xl font-bold text-slate-800">{score}</span>
          <span className="text-sm text-slate-400 font-medium">/ {maxScore}</span>
        </div>
      </div>

      <div className={`px-4 py-1.5 rounded-full text-sm font-bold mb-4 inline-block border`}
           style={{ borderColor: color, color: color, backgroundColor: `${color}10` }}>
        {result.band}
      </div>

      <p className="text-slate-600 text-sm italic">
        "{result.summary}"
      </p>
    </div>
  );
};
