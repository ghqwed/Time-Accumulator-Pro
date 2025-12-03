import React from 'react';
import { TimeDuration } from '../types';

interface TimeDisplayProps {
  duration: TimeDuration;
  totalHoursAndMinutes: { hours: number; minutes: number };
  label: string;
}

const UnitBox: React.FC<{ value: number; unit: string; colorClass: string }> = ({ value, unit, colorClass }) => (
  <div className={`flex flex-col items-center justify-center p-4 rounded-xl ${colorClass} min-w-[80px] sm:min-w-[100px] shadow-sm transition-all duration-300 transform hover:scale-105`}>
    <span className="text-3xl sm:text-4xl font-bold tracking-tight">{value}</span>
    <span className="text-xs sm:text-sm opacity-80 font-medium uppercase tracking-wider mt-1">{unit}</span>
  </div>
);

export const TimeDisplay: React.FC<TimeDisplayProps> = ({ duration, totalHoursAndMinutes, label }) => {
  return (
    <div className="w-full bg-white rounded-3xl p-6 sm:p-8 shadow-lg border border-slate-100 transition-all">
      <h2 className="text-slate-400 text-sm font-semibold uppercase tracking-widest mb-6 text-center">
        {label} (自动晋位)
      </h2>
      <div className="flex flex-wrap justify-center gap-3 sm:gap-6 mb-8">
        <UnitBox value={duration.months} unit="月" colorClass="bg-indigo-50 text-indigo-600" />
        <UnitBox value={duration.days} unit="天" colorClass="bg-blue-50 text-blue-600" />
        <UnitBox value={duration.hours} unit="小时" colorClass="bg-sky-50 text-sky-600" />
        <UnitBox value={duration.minutes} unit="分钟" colorClass="bg-cyan-50 text-cyan-600" />
      </div>

      <div className="border-t border-slate-100 pt-6">
        <h3 className="text-slate-400 text-xs font-semibold uppercase tracking-widest mb-3 text-center">
          总工时换算 (仅小时)
        </h3>
        <div className="flex justify-center items-baseline space-x-2 text-slate-700 bg-slate-50 rounded-xl p-4 mx-auto max-w-sm">
          <span className="text-3xl font-bold text-slate-800">{totalHoursAndMinutes.hours}</span>
          <span className="text-sm font-medium text-slate-500 mr-2">小时</span>
          <span className="text-3xl font-bold text-slate-800">{totalHoursAndMinutes.minutes}</span>
          <span className="text-sm font-medium text-slate-500">分钟</span>
        </div>
      </div>
    </div>
  );
};