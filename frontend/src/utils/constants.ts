import { TimeRangeOption, LogLevelOption } from '../types';

export const TIME_RANGE_OPTIONS: TimeRangeOption[] = [
  { label: "10m", minutes: 10 },
  { label: "30m", minutes: 30 },
  { label: "1hr", minutes: 60 },
  { label: "6hr", minutes: 360 },
  { label: "12hr", minutes: 720 },
  { label: "24hr", minutes: 1440 }
];

export const LOG_LEVELS: LogLevelOption[] = [
  { value: '', label: 'All Levels' },
  { value: 'error', label: 'Error' },
  { value: 'warn', label: 'Warning' },
  { value: 'info', label: 'Info' },
  { value: 'debug', label: 'Debug' }
];
