import React, { useState, useCallback } from 'react';
import { TimeDuration, TimeInputState, HistoryEntry } from './types';
import { toTotalMinutes, fromTotalMinutes, fromTotalMinutesToHours } from './utils/timeLogic';
import { TimeDisplay } from './components/TimeDisplay';
import { InputSection } from './components/InputSection';
import { HistoryList } from './components/HistoryList';

const INITIAL_INPUTS: TimeInputState = {
  months: '',
  days: '',
  hours: '',
  minutes: ''
};

const App: React.FC = () => {
  // Source of truth is total minutes
  const [totalMinutes, setTotalMinutes] = useState<number>(0);
  
  // Input form state
  const [inputs, setInputs] = useState<TimeInputState>(INITIAL_INPUTS);
  
  // History log
  const [history, setHistory] = useState<HistoryEntry[]>([]);

  // Derived state for display
  const currentDuration = fromTotalMinutes(totalMinutes);
  const totalHoursAndMinutes = fromTotalMinutesToHours(totalMinutes);

  const handleInputChange = useCallback((field: keyof TimeInputState, value: string) => {
    // Only allow numeric input
    if (value === '' || /^\d+$/.test(value)) {
      setInputs(prev => ({ ...prev, [field]: value }));
    }
  }, []);

  const handleClearInputs = useCallback(() => {
    setInputs(INITIAL_INPUTS);
  }, []);

  const handleAdd = useCallback(() => {
    const durationToAdd: TimeDuration = {
      months: parseInt(inputs.months || '0', 10),
      days: parseInt(inputs.days || '0', 10),
      hours: parseInt(inputs.hours || '0', 10),
      minutes: parseInt(inputs.minutes || '0', 10),
    };

    const addedMinutes = toTotalMinutes(durationToAdd);

    if (addedMinutes === 0) return;

    setTotalMinutes(prev => {
      const newTotal = prev + addedMinutes;
      
      const newEntry: HistoryEntry = {
        id: Date.now().toString() + Math.random().toString(),
        added: durationToAdd,
        previousTotalInMinutes: prev,
        newTotalInMinutes: newTotal,
        timestamp: Date.now()
      };
      
      setHistory(prevHist => [newEntry, ...prevHist]);
      return newTotal;
    });

    handleClearInputs();
  }, [inputs, handleClearInputs]);

  const handleReset = useCallback(() => {
    if (window.confirm('确定要重置所有累加数据吗？')) {
      setTotalMinutes(0);
      setHistory([]);
      handleClearInputs();
    }
  }, [handleClearInputs]);

  return (
    <div className="min-h-screen bg-slate-50 py-8 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-3xl mx-auto">
        <header className="mb-8 text-center">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            时间累加器
          </h1>
          <p className="mt-2 text-slate-500">
            自动换算进位 (1月=30天)
          </p>
        </header>

        <main>
          {/* Main Display Area */}
          <TimeDisplay 
            duration={currentDuration} 
            totalHoursAndMinutes={totalHoursAndMinutes}
            label="当前累计总时长" 
          />

          {/* Input Area */}
          <InputSection 
            inputs={inputs} 
            onChange={handleInputChange} 
            onAdd={handleAdd}
            onClear={handleClearInputs}
          />

          {/* History Log */}
          <HistoryList history={history} onReset={handleReset} />
        </main>
        
        <footer className="mt-12 text-center text-slate-400 text-sm">
          <p>© {new Date().getFullYear()} Time Accumulator. Built with React & Tailwind.</p>
        </footer>
      </div>
    </div>
  );
};

export default App;