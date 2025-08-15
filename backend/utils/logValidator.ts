import { LogEntry, LogLevel } from "../models/LogEntry";

export function validateLogEntry(log: Partial<LogEntry>): string | null {
  const requiredFields = [
    "level", "message", "resourceId", "timestamp",
    "traceId", "spanId", "commit", "metadata"
  ];

  const validLevels: LogLevel[] = ["error", "warn", "info", "debug"];

  for (const field of requiredFields) {
    if (!(field in log)) return `Missing required field: ${field}`;
  }

  if (!validLevels.includes(log.level as LogLevel)) {
    return `Invalid level. Must be one of: ${validLevels.join(", ")}`;
  }

  if (!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(\.\d{3})?Z$/.test(log.timestamp!)) {
    return "Invalid timestamp format. Must be ISO 8601";
  }

  if (typeof log.metadata !== "object") {
    return "Invalid metadata type";
  }

  return null;
}
