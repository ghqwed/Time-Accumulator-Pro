import React from 'react';
import { HistoryEntry } from '../types';
import { formatDuration } from '../utils/timeLogic';

interface HistoryListProps {
  history: HistoryEntry[];
  onReset: () => void;
}

export const HistoryList: React.FC<HistoryListProps> = ({ history, onReset }) => {
  if (history.length === 0) return null;

  return (
    <div className="mt-8">
      <div className="flex items-center justify-between mb-4 px-2">
        <h3 className="text-slate-500 text-sm font-semibold uppercase tracking-wider">计算记录</h3>
        <button 
          onClick={onReset}
          className="text-xs text-red-400 hover:text-red-600 bg-red-50 hover:bg-red-100 px-3 py-1 rounded-full transition-colors"
        >
          全部重置
        </button>
      </div>
      
      <div className="space-y-3">
        {history.map((entry) => (
          <div key={entry.id} className="bg-white rounded-xl p-4 border border-slate-100 shadow-sm flex items-center justify-between animate-in fade-in slide-in-from-bottom-2 duration-300">
            <div className="flex flex-col">
              <span className="text-xs text-slate-400 mb-1">
                {new Date(entry.timestamp).toLocaleTimeString()}
              </span>
              <div className="flex items-center space-x-2 text-slate-700 font-medium">
                <span className="bg-green-100 text-green-700 p-1 rounded-md text-xs font-bold">+</span>
                <span>{formatDuration(entry.added)}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};