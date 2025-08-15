import { LogService } from '../services/LogService';
import { LogRepository } from '../repositories/LogRepository';
import { LogEntry } from '../models/LogEntry';

describe('LogService.queryLogs', () => {
  let service: LogService;
  let mockRepo: jest.Mocked<LogRepository>;

  const sampleLogs: LogEntry[] = [
    {
      level: 'error',
      message: 'Database connection failed',
      resourceId: 'server-1',
      timestamp: '2024-01-01T10:00:00Z',
      traceId: 'trace1',
      spanId: 'span1',
      commit: 'abc123',
      metadata: {},
    },
    {
      level: 'info',
      message: 'User login success',
      resourceId: 'server-2',
      timestamp: '2024-01-02T12:00:00Z',
      traceId: 'trace2',
      spanId: 'span2',
      commit: 'def456',
      metadata: {},
    },
  ];

  beforeEach(() => {
    mockRepo = {
      getAll: jest.fn().mockResolvedValue(sampleLogs),
    } as any;

    service = new LogService(mockRepo);
  });

  it('returns all logs if no filters provided', async () => {
    const logs = await service.queryLogs({});
    expect(logs.length).toBe(2);
  });

  it('filters by level', async () => {
    const logs = await service.queryLogs({ level: 'error' });
    expect(logs.length).toBe(1);
    expect(logs[0].level).toBe('error');
  });

  it('filters by message (case insensitive partial match)', async () => {
    const logs = await service.queryLogs({ message: 'USER' });
    expect(logs.length).toBe(1);
    expect(logs[0].message).toBe('User login success');
  });

  it('filters by resourceId', async () => {
    const logs = await service.queryLogs({ resourceId: 'server-1' });
    expect(logs.length).toBe(1);
    expect(logs[0].resourceId).toBe('server-1');
  });

  it('filters by timestamp range', async () => {
    const logs = await service.queryLogs({
      timestamp_start: '2024-01-02T00:00:00Z',
      timestamp_end: '2024-01-03T00:00:00Z',
    });
    expect(logs.length).toBe(2);
    expect(logs[0].timestamp).toBe('2024-01-02T12:00:00Z');
  });

  it('returns empty array if no logs match filters', async () => {
    const logs = await service.queryLogs({ level: 'warn' });
    expect(logs.length).toBe(0);
  });
});
