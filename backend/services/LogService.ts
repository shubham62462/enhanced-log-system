import { LogEntry } from "../models/LogEntry";
import { LogRepository } from "../repositories/LogRepository";
import { validateLogEntry } from "../utils/logValidator";

export class LogService {
  constructor(private repository: LogRepository) {}

  async addLog(entry: Partial<LogEntry>): Promise<LogEntry> {
    const validationError = validateLogEntry(entry);
    if (validationError) throw new Error(validationError);

    const newEntry: LogEntry = {
      ...entry,
      timestamp: entry.timestamp ?? new Date().toISOString(),
    } as LogEntry;

    await this.repository.add(newEntry);
    return newEntry;
  }

  async queryLogs(filters: Record<string, string | undefined>): Promise<LogEntry[]> {
    const logs = await this.repository.getAll();

    return logs.filter((log) => {
      if (filters.level && log.level !== filters.level) return false;
      if (filters.message && !log.message.toLowerCase().includes(filters.message.toLowerCase())) return false;
      if (filters.resourceId && log.resourceId !== filters.resourceId) return false;
      if (filters.traceId && log.traceId !== filters.traceId) return false;
      if (filters.spanId && log.spanId !== filters.spanId) return false;
      if (filters.commit && log.commit !== filters.commit) return false;
      if (filters.timestampStart || filters.timestampEnd) {
        const logTime = new Date(log.timestamp).getTime();
        if (filters.timestampStart && logTime < new Date(decodeURIComponent(filters.timestampStart)).getTime()) return false;
        if (filters.timestampEnd && logTime > new Date(decodeURIComponent(filters.timestampEnd)).getTime()) return false;
      }

      return true;
    }).sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
  }
}
