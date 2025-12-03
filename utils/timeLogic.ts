import { TimeDuration } from '../types';

// Constants for conversion (Approximate standards for generic duration)
const DAYS_IN_MONTH = 30;
const HOURS_IN_DAY = 24;
const MINUTES_IN_HOUR = 60;

/**
 * Converts a TimeDuration object into total minutes.
 */
export const toTotalMinutes = (duration: TimeDuration): number => {
  let total = duration.minutes;
  total += duration.hours * MINUTES_IN_HOUR;
  total += duration.days * HOURS_IN_DAY * MINUTES_IN_HOUR;
  total += duration.months * DAYS_IN_MONTH * HOURS_IN_DAY * MINUTES_IN_HOUR;
  return total;
};

/**
 * Converts total minutes back into a normalized TimeDuration.
 * Handles the "Automatic Carry-over" (自动晋位).
 */
export const fromTotalMinutes = (totalMinutes: number): TimeDuration => {
  let remaining = totalMinutes;

  const monthInMins = DAYS_IN_MONTH * HOURS_IN_DAY * MINUTES_IN_HOUR;
  const dayInMins = HOURS_IN_DAY * MINUTES_IN_HOUR;
  const hourInMins = MINUTES_IN_HOUR;

  const months = Math.floor(remaining / monthInMins);
  remaining %= monthInMins;

  const days = Math.floor(remaining / dayInMins);
  remaining %= dayInMins;

  const hours = Math.floor(remaining / hourInMins);
  remaining %= hourInMins;

  const minutes = remaining;

  return { months, days, hours, minutes };
};

/**
 * Converts total minutes into just Hours and Minutes (no Days/Months).
 */
export const fromTotalMinutesToHours = (totalMinutes: number): { hours: number; minutes: number } => {
  const hours = Math.floor(totalMinutes / MINUTES_IN_HOUR);
  const minutes = totalMinutes % MINUTES_IN_HOUR;
  return { hours, minutes };
};

export const formatDuration = (d: TimeDuration): string => {
  const parts = [];
  if (d.months > 0) parts.push(`${d.months}个月`);
  if (d.days > 0) parts.push(`${d.days}天`);
  if (d.hours > 0) parts.push(`${d.hours}小时`);
  if (d.minutes > 0) parts.push(`${d.minutes}分钟`);
  
  if (parts.length === 0) return "0分钟";
  return parts.join(" ");
};