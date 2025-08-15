import React from 'react';
import LogItem from './LogItem';
import { Log } from '../../types';

interface LogListProps {
  logs: Log[];
  loading: boolean;
  error: string | null;
}

const LogList: React.FC<LogListProps> = ({ logs, loading, error }) => {
  if (loading) {
    return (
      <div className="loading">
        <div className="loading-spinner"></div>
        <p>Loading logs...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error-state">
        <div className="error-icon">⚠️</div>
        <h3>Error loading logs</h3>
        <p>{error}</p>
      </div>
    );
  }

  if (logs.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-state-icon">📝</div>
        <h3>No logs found</h3>
        <p>Try adjusting your filters to see more results</p>
      </div>
    );
  }

  return (
    <div className="log-list">
      {logs.map((log, index) => (
        <LogItem key={log.id || `${log.timestamp}-${index}`} log={log} />
      ))}
    </div>
  );
};

export default LogList;
