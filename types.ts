export interface TimeDuration {
  months: number;
  days: number;
  hours: number;
  minutes: number;
}

export interface TimeInputState {
  months: string;
  days: string;
  hours: string;
  minutes: string;
}

export interface HistoryEntry {
  id: string;
  added: TimeDuration;
  previousTotalInMinutes: number;
  newTotalInMinutes: number;
  timestamp: number;
}