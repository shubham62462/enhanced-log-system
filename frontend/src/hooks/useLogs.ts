import { useState, useEffect, useCallback } from 'react';
import { logsApi } from '../services/api';
import { useApi } from './useApi';
import { useDebounce } from './useDebounce';
import { Log, Filters } from '../types';

export function useLogs() {
  const [logs, setLogs] = useState<Log[]>([]);
  const [filters, setFilters] = useState<Filters>({
    message: '',
    level: '',
    resourceId: '',
    timestampStart: '',
    timestampEnd: '',
    traceId: '',
    spanId: '',
    commit: ''
  });

  const { loading, error, execute } = useApi();
  const debouncedMessage = useDebounce(filters.message, 300);

  const fetchLogs = useCallback(async () => {
    try {
      const params = {
        ...filters,
        message: debouncedMessage,
      };
      
      const response = await execute(logsApi.getLogs, params);
      setLogs(response.data || response);
    } catch (err) {
      console.error('Failed to fetch logs:', err);
    }
  }, [execute, filters.level, filters.resourceId, filters.timestampStart, filters.timestampEnd, 
      filters.traceId, filters.spanId, filters.commit, debouncedMessage]);

  useEffect(() => {
    fetchLogs();
  }, [fetchLogs]);

  const addLog = useCallback(async (logData: Omit<Log, 'id'>) => {
    try {
      const newLog = await execute(logsApi.createLog, logData);
      setLogs(prevLogs => [newLog, ...prevLogs]);
      return newLog;
    } catch (err) {
      console.error('Failed to add log:', err);
      throw err;
    }
  }, [execute]);

  return {
    logs,
    loading,
    error,
    filters,
    setFilters,
    addLog,
    refetch: fetchLogs,
  };
}