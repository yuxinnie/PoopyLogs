import { LogEntry } from '../types';

const STORAGE_KEY = 'poopfree_logs';

export const saveLog = (log: LogEntry): void => {
  const existing = getLogs();
  const updated = [log, ...existing];
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
};

export const getLogs = (): LogEntry[] => {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return [];
  try {
    return JSON.parse(raw);
  } catch (e) {
    console.error("Failed to parse logs", e);
    return [];
  }
};

export const getLastLog = (): LogEntry | null => {
  const logs = getLogs();
  return logs.length > 0 ? logs[0] : null;
};

export const getLogsByDate = (date: Date): LogEntry[] => {
  const logs = getLogs();
  const target = new Date(date).setHours(0, 0, 0, 0);
  return logs.filter(log => {
    const logDate = new Date(log.timestamp).setHours(0, 0, 0, 0);
    return logDate === target;
  });
};
