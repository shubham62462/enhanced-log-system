export interface Log {
  id?: string;
  level: string;
  message: string;
  resourceId: string;
  timestamp: string;
  traceId: string;
  spanId: string;
  commit: string;
  metadata: Record<string, any>;
}

export interface Filters {
  message: string;
  level: string;
  resourceId: string;
  timestampStart: string;
  timestampEnd: string;
  traceId: string;
  spanId: string;
  commit: string;
}

export interface DateRange {
  start: string;
  end: string;
}

export interface TimeRangeOption {
  label: string;
  minutes: number;
}

export interface LogLevelOption {
  value: string;
  label: string;
}
