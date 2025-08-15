import React, { useState } from 'react';
import { Log } from '../../types';

interface LogItemProps {
  log: Log;
}

const LogItem: React.FC<LogItemProps> = ({ log }) => {
  const [expanded, setExpanded] = useState(false);

  const formatTimestamp = (timestamp: string): string => {
    const date = new Date(timestamp);
    return date.toLocaleTimeString('en-US', { 
      hour12: false, 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  const formatFullTimestamp = (timestamp: string): string => {
    return new Date(timestamp).toLocaleString();
  };

  const formatMetadata = (metadata: Record<string, any>): string => {
    return JSON.stringify(metadata, null, 2);
  };

  const truncateId = (id: string, maxLength = 10): string => {
    return id.length > maxLength ? id.substring(0, maxLength) + '...' : id;
  };

  const truncateMessage = (message: string, maxLength = 60): string => {
    return message.length > maxLength ? message.substring(0, maxLength) + '...' : message;
  };

  const handleRowClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setExpanded(!expanded);
  };

  return (
    <div className={`log-item ${expanded ? 'log-item--expanded' : ''}`}>
      <div className="log-item-compact" onClick={handleRowClick} style={{cursor: 'pointer'}}>
        <span className={`log-level-badge log-level-badge--${log.level}`}>
          {log.level.charAt(0).toUpperCase()}
        </span>
        <span className="log-timestamp-compact">
          {formatTimestamp(log.timestamp)}
        </span>
        <span className="log-resource-compact" title={log.resourceId}>
          {truncateId(log.resourceId)}
        </span>
        <span className="log-message-compact" title={log.message}>
          {truncateMessage(log.message)}
        </span>
        <span className={`expand-arrow ${expanded ? 'expand-arrow--expanded' : ''}`}>
          ▶
        </span>
      </div>

      {expanded && (
        <div className="log-item-expanded">
          <div className="log-message">
            {log.message}
          </div>

          <div className="log-details-grid">
            <div className="log-detail-item">
              <span className="log-detail-label">Timestamp</span>
              <span className="log-detail-value">{formatFullTimestamp(log.timestamp)}</span>
            </div>
            <div className="log-detail-item">
              <span className="log-detail-label">Level</span>
              <span className="log-detail-value">{log.level.toUpperCase()}</span>
            </div>
            <div className="log-detail-item">
              <span className="log-detail-label">Resource ID</span>
              <span className="log-detail-value">{log.resourceId}</span>
            </div>
            <div className="log-detail-item">
              <span className="log-detail-label">Trace ID</span>
              <span className="log-detail-value">{log.traceId}</span>
            </div>
            <div className="log-detail-item">
              <span className="log-detail-label">Span ID</span>
              <span className="log-detail-value">{log.spanId}</span>
            </div>
            <div className="log-detail-item">
              <span className="log-detail-label">Commit</span>
              <span className="log-detail-value">{log.commit}</span>
            </div>
          </div>

          {log.metadata && Object.keys(log.metadata).length > 0 && (
            <div className="log-metadata-expanded">
              <div className="log-metadata-title">Metadata</div>
              <div className="log-metadata-content">
                {formatMetadata(log.metadata)}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default LogItem;
