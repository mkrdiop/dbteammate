
export interface Agent {
  id: string;
  name: string;
  status: 'online' | 'offline' | 'busy';
  lastHeartbeat: string;
  region: string;
  database: string;
}

export interface QueryResult {
  columns: string[];
  rows: any[][];
  durationMs: number;
  affectedRows?: number;
  error?: string;
}

export enum View {
  DASHBOARD = 'DASHBOARD',
  QUERY_CONSOLE = 'QUERY_CONSOLE',
  AGENT_SETUP = 'AGENT_SETUP',
  DOCS = 'DOCS',
  AUDIT_LOGS = 'AUDIT_LOGS',
  SETTINGS = 'SETTINGS',
}

export interface LogEntry {
  id: string;
  timestamp: string;
  level: 'info' | 'warn' | 'error' | 'success';
  message: string;
  agentId?: string;
  user?: string;
}
