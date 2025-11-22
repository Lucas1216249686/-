import React from 'react';

interface Props {
  value: string;
  onChange: (val: string) => void;
  label: string;
  placeholder: string;
  heightClass?: string;
  fontClass?: string;
}

export const TextEditor: React.FC<Props> = ({ 
  value, 
  onChange, 
  label, 
  placeholder, 
  heightClass = "h-32",
  fontClass = "font-sans"
}) => {
  return (
    <div className="flex flex-col gap-2 w-full">
      <label className="text-xs font-bold uppercase tracking-wider text-slate-500 ml-1">
        {label}
      </label>
      <textarea
        className={`w-full p-4 rounded-xl border border-slate-200 bg-white text-slate-800 placeholder-slate-300 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none resize-none transition-all shadow-sm ${heightClass} ${fontClass}`}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
};
