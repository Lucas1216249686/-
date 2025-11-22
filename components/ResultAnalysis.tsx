import React, { useState } from 'react';
import { GradingResult } from '../types';
import { ScoreCard } from './ScoreCard';
import { GradingCriteria } from './GradingCriteria';
import { Check, FileText, Sparkles, PenTool } from 'lucide-react';

interface Props {
  result: GradingResult;
}

export const ResultAnalysis: React.FC<Props> = ({ result }) => {
  const [activeTab, setActiveTab] = useState<'analysis' | 'revised' | 'model'>('analysis');

  return (
    <div className="max-w-2xl mx-auto space-y-6 animate-fade-in pb-20">
      <ScoreCard result={result} />

      {/* Tabs */}
      <div className="flex p-1 bg-slate-100 rounded-xl">
        <button
          onClick={() => setActiveTab('analysis')}
          className={`flex-1 py-2.5 text-sm font-semibold rounded-lg flex items-center justify-center gap-2 transition-all ${
            activeTab === 'analysis' 
              ? 'bg-white text-indigo-600 shadow-sm' 
              : 'text-slate-500 hover:text-slate-700'
          }`}
        >
          <FileText size={16} /> Analysis
        </button>
        <button
          onClick={() => setActiveTab('revised')}
          className={`flex-1 py-2.5 text-sm font-semibold rounded-lg flex items-center justify-center gap-2 transition-all ${
            activeTab === 'revised' 
              ? 'bg-white text-emerald-600 shadow-sm' 
              : 'text-slate-500 hover:text-slate-700'
          }`}
        >
          <PenTool size={16} /> Revised
        </button>
        <button
          onClick={() => setActiveTab('model')}
          className={`flex-1 py-2.5 text-sm font-semibold rounded-lg flex items-center justify-center gap-2 transition-all ${
            activeTab === 'model' 
              ? 'bg-white text-amber-600 shadow-sm' 
              : 'text-slate-500 hover:text-slate-700'
          }`}
        >
          <Sparkles size={16} /> Model Essay
        </button>
      </div>

      {/* Tab Content */}
      <div className="min-h-[400px]">
        {activeTab === 'analysis' && (
          <div className="space-y-8 animate-fade-in">
            <GradingCriteria result={result} />
            
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
              <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
                <span className="w-2 h-6 bg-indigo-500 rounded-full block"></span>
                Key Improvements
              </h3>
              <ul className="space-y-3">
                {result.improvements.map((imp, idx) => (
                  <li key={idx} className="flex gap-3 text-slate-700 text-sm leading-relaxed p-3 bg-slate-50 rounded-lg">
                    <span className="font-bold text-indigo-500 min-w-[1.5rem]">{idx + 1}.</span>
                    {imp}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {activeTab === 'revised' && (
          <div className="bg-white p-8 rounded-2xl border border-emerald-100 shadow-sm animate-fade-in relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-emerald-500" />
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-emerald-100 rounded-lg text-emerald-600">
                <PenTool size={24} />
              </div>
              <div>
                <h3 className="text-xl font-bold text-slate-800">Revised Version</h3>
                <p className="text-slate-500 text-sm">Your essay corrected for grammar and flow.</p>
              </div>
            </div>
            <div className="prose prose-slate max-w-none">
              <p className="whitespace-pre-wrap leading-8 text-slate-700 font-serif text-lg">
                {result.revisedEssay}
              </p>
            </div>
          </div>
        )}

        {activeTab === 'model' && (
          <div className="bg-white p-8 rounded-2xl border border-amber-100 shadow-sm animate-fade-in relative overflow-hidden">
             <div className="absolute top-0 left-0 w-full h-1 bg-amber-500" />
             <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-amber-100 rounded-lg text-amber-600">
                <Sparkles size={24} />
              </div>
              <div>
                <h3 className="text-xl font-bold text-slate-800">Model Essay (Fan Wen)</h3>
                <p className="text-slate-500 text-sm">A Band 1 (15 points) example for this topic.</p>
              </div>
            </div>
            <div className="prose prose-slate max-w-none">
              <p className="whitespace-pre-wrap leading-8 text-slate-700 font-serif text-lg">
                {result.modelEssay}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};