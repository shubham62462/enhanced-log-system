export type LogLevel = "error" | "warn" | "info" | "debug";

export interface LogMetadata {
  [key: string]: any;
}

export interface LogEntry {
  level: LogLevel;
  message: string;
  resourceId: string;
  timestamp: string;
  traceId: string;
  spanId: string;
  commit: string;
  metadata: LogMetadata;
}
