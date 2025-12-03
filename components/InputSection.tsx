import React from 'react';
import { TimeInputState } from '../types';

interface InputSectionProps {
  inputs: TimeInputState;
  onChange: (field: keyof TimeInputState, value: string) => void;
  onAdd: () => void;
  onClear: () => void;
}

const InputField: React.FC<{
  label: string;
  value: string;
  onChange: (val: string) => void;
  placeholder?: string;
  onEnter: () => void;
}> = ({ label, value, onChange, placeholder, onEnter }) => (
  <div className="flex flex-col space-y-2">
    <label className="text-sm font-medium text-slate-600 ml-1">{label}</label>
    <input
      type="number"
      min="0"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      onKeyDown={(e) => e.key === 'Enter' && onEnter()}
      placeholder={placeholder}
      className="w-full bg-slate-50 border border-slate-200 text-slate-800 text-lg rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 block p-3 transition-all outline-none"
    />
  </div>
);

export const InputSection: React.FC<InputSectionProps> = ({ inputs, onChange, onAdd, onClear }) => {
  return (
    <div className="bg-white rounded-3xl shadow-lg border border-slate-100 p-6 sm:p-8 mt-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-bold text-slate-800">添加时长</h3>
        <button 
          onClick={onClear}
          className="text-sm text-slate-400 hover:text-red-500 transition-colors"
        >
          清空输入
        </button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <InputField 
          label="月" 
          value={inputs.months} 
          onChange={(v) => onChange('months', v)} 
          placeholder="0"
          onEnter={onAdd}
        />
        <InputField 
          label="天" 
          value={inputs.days} 
          onChange={(v) => onChange('days', v)} 
          placeholder="0"
          onEnter={onAdd}
        />
        <InputField 
          label="小时" 
          value={inputs.hours} 
          onChange={(v) => onChange('hours', v)} 
          placeholder="0"
          onEnter={onAdd}
        />
        <InputField 
          label="分钟" 
          value={inputs.minutes} 
          onChange={(v) => onChange('minutes', v)} 
          placeholder="0"
          onEnter={onAdd}
        />
      </div>

      <button
        onClick={onAdd}
        className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold py-4 rounded-xl shadow-md transform active:scale-[0.98] transition-all flex items-center justify-center space-x-2 text-lg"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
        </svg>
        <span>累计时长</span>
      </button>
    </div>
  );
};