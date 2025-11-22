import React from 'react';
import { CheckCircle2, AlertCircle, FileText, Layout, AlignLeft } from 'lucide-react';
import { GradingResult } from '../types';

interface Props {
  result: GradingResult;
}

const ProgressBar = ({ score, colorClass }: { score: number; colorClass: string }) => (
  <div className="h-2 w-full bg-slate-100 rounded-full mt-2 overflow-hidden">
    <div 
      className={`h-full rounded-full ${colorClass}`} 
      style={{ width: `${(score / 10) * 100}%` }}
    ></div>
  </div>
);

export const GradingCriteria: React.FC<Props> = ({ result }) => {
  const criteria = [
    {
      key: 'content',
      title: 'Content & Relevance',
      icon: <FileText className="w-5 h-5 text-indigo-600" />,
      data: result.criteria.content,
      color: 'bg-indigo-500'
    },
    {
      key: 'grammar',
      title: 'Grammar & Vocabulary',
      icon: <CheckCircle2 className="w-5 h-5 text-emerald-600" />,
      data: result.criteria.grammar,
      color: 'bg-emerald-500'
    },
    {
      key: 'coherence',
      title: 'Coherence & Logic',
      icon: <AlignLeft className="w-5 h-5 text-blue-600" />,
      data: result.criteria.coherence,
      color: 'bg-blue-500'
    },
    {
      key: 'format',
      title: 'Format & Register',
      icon: <Layout className="w-5 h-5 text-purple-600" />,
      data: result.criteria.format,
      color: 'bg-purple-500'
    }
  ];

  return (
    <div className="space-y-6">
      {criteria.map((c) => (
        <div key={c.key} className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm transition-all hover:shadow-md">
          <div className="flex items-start justify-between mb-3">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-slate-50 rounded-lg">
                {c.icon}
              </div>
              <h3 className="font-semibold text-slate-800">{c.title}</h3>
            </div>
            <span className="text-sm font-bold text-slate-500">{c.data.score}/10</span>
          </div>
          
          <p className="text-slate-600 text-sm leading-relaxed">
            {c.data.feedback}
          </p>

          <ProgressBar score={c.data.score} colorClass={c.color} />
        </div>
      ))}
      
      {result.correctedSnippet && (
        <div className="bg-amber-50 p-5 rounded-xl border border-amber-100">
          <div className="flex items-center gap-2 mb-2 text-amber-800 font-semibold">
             <AlertCircle className="w-5 h-5" />
             <span>Correction Highlight</span>
          </div>
          <p className="text-amber-900 italic text-sm">
            "{result.correctedSnippet}"
          </p>
        </div>
      )}
    </div>
  );
};
