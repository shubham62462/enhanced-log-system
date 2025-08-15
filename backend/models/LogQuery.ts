export interface LogQuery {
  level?: string;
  message?: string;
  resourceId?: string;
  traceId?: string;
  spanId?: string;
  commit?: string;
  timestamp_start?: string;
  timestamp_end?: string;
  [key: string]: string | undefined;
}
