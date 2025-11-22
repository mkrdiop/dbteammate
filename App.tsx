
import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import QueryConsole from './components/QueryConsole';
import AgentSetup from './components/AgentSetup';
import Documentation from './components/Documentation';
import AuditLogs from './components/AuditLogs';
import Settings from './components/Settings';
import { View, Agent, LogEntry } from './types';
import { MOCK_AGENTS, MOCK_LOGS } from './constants';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>(View.DASHBOARD);
  const [agents] = useState<Agent[]>(MOCK_AGENTS);
  const [logs, setLogs] = useState<LogEntry[]>(MOCK_LOGS);

  const handleAddLog = (sql: string, agentId: string) => {
    const agentName = agents.find(a => a.id === agentId)?.name || agentId;
    const newLog: LogEntry = {
      id: `log-${Date.now()}`,
      timestamp: new Date().toISOString(),
      level: 'success',
      message: `Query executed: ${sql.substring(0, 50)}${sql.length > 50 ? '...' : ''}`,
      agentId: agentName,
      user: 'admin@company.com'
    };
    setLogs(prev => [newLog, ...prev]);
  };

  const renderView = () => {
    switch (currentView) {
      case View.DASHBOARD:
        return <Dashboard agents={agents} />;
      case View.QUERY_CONSOLE:
        return <QueryConsole agents={agents} onQueryRun={handleAddLog} />;
      case View.AGENT_SETUP:
        return <AgentSetup onNavigate={setCurrentView} />;
      case View.DOCS:
        return <Documentation />;
      case View.AUDIT_LOGS:
        return <AuditLogs logs={logs} />;
      case View.SETTINGS:
        return <Settings />;
      default:
        return <Dashboard agents={agents} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 font-sans selection:bg-blue-500/30">
      <Navbar />
      <div className="flex max-w-[1920px] mx-auto">
        <Sidebar currentView={currentView} onChangeView={setCurrentView} />
        <main className="flex-1 h-[calc(100vh-64px)] overflow-y-auto bg-slate-950 relative">
          {renderView()}
        </main>
      </div>
    </div>
  );
};

export default App;
