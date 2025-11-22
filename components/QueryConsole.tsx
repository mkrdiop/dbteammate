
import React, { useState, useEffect, useRef } from 'react';
import { Play, Sparkles, Eraser, Database, Loader2, AlertTriangle, Terminal } from 'lucide-react';
import { Agent, QueryResult } from '../types';
import { generateSqlFromNaturalLanguage } from '../services/geminiService';

interface QueryConsoleProps {
  agents: Agent[];
  onQueryRun: (sql: string, agentId: string) => void;
}

const QueryConsole: React.FC<QueryConsoleProps> = ({ agents, onQueryRun }) => {
  const [selectedAgent, setSelectedAgent] = useState<string>(agents[0]?.id || '');
  const [sql, setSql] = useState<string>('');
  const [naturalLanguagePrompt, setNaturalLanguagePrompt] = useState<string>('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [isExecuting, setIsExecuting] = useState(false);
  const [result, setResult] = useState<QueryResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleGenerateSql = async () => {
    if (!naturalLanguagePrompt.trim()) return;

    setIsGenerating(true);
    setError(null);
    try {
      const schemaMock = "users (id, name, email, created_at), orders (id, user_id, total, status)";
      const generatedSql = await generateSqlFromNaturalLanguage(naturalLanguagePrompt, schemaMock);
      setSql(generatedSql);
    } catch (err: any) {
      setError(err.message || "Failed to generate SQL");
    } finally {
      setIsGenerating(false);
    }
  };

  const handleExecute = () => {
    if (!sql.trim() || !selectedAgent) return;
    setIsExecuting(true);
    setResult(null);
    setError(null);

    // Simulate network delay and execution
    setTimeout(() => {
      setIsExecuting(false);
      // Mock logic based on SQL content
      if (sql.toLowerCase().includes('error')) {
        setError("ERROR: syntax error at or near \"error\"");
      } else {
        // Successful mock execution
        setResult({
          columns: ['id', 'name', 'email', 'role', 'last_login'],
          rows: [
            [1, 'Alice Smith', 'alice@example.com', 'admin', '2023-10-27 10:00:00'],
            [2, 'Bob Jones', 'bob@example.com', 'viewer', '2023-10-26 14:30:00'],
            [3, 'Charlie Day', 'charlie@example.com', 'editor', '2023-10-27 09:15:00'],
          ],
          durationMs: 45,
        });
        
        // Log the action
        onQueryRun(sql, selectedAgent);
      }
    }, 800);
  };

  return (
    <div className="h-[calc(100vh-64px)] flex flex-col bg-slate-950">
      {/* Toolbar */}
      <div className="px-6 py-4 border-b border-slate-800 bg-slate-900/50 flex items-center justify-between backdrop-blur">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <Database className="w-4 h-4 text-slate-400" />
            <select 
              value={selectedAgent}
              onChange={(e) => setSelectedAgent(e.target.value)}
              className="bg-slate-800 border border-slate-700 text-slate-200 text-sm rounded-md px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {agents.map(a => (
                <option key={a.id} value={a.id}>{a.name} ({a.region})</option>
              ))}
            </select>
          </div>
          <div className="h-6 w-px bg-slate-700 mx-2"></div>
          <button 
            onClick={handleExecute}
            disabled={isExecuting || !sql}
            className="flex items-center gap-2 px-4 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-medium rounded-md transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isExecuting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Play className="w-4 h-4" />}
            Run Query
          </button>
          <button 
            onClick={() => setSql('')}
            className="p-2 text-slate-400 hover:text-white transition-colors"
            title="Clear Editor"
          >
            <Eraser className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Editor Section */}
      <div className="flex-1 flex flex-col lg:flex-row overflow-hidden">
        
        {/* Input Area */}
        <div className="flex-1 flex flex-col border-r border-slate-800">
          {/* AI Assistant */}
          <div className="p-4 border-b border-slate-800 bg-slate-900/30">
            <label className="block text-xs font-medium text-blue-400 mb-2 flex items-center gap-2">
              <Sparkles className="w-3 h-3" />
              AI ASSISTANT (Gemini 2.5 Flash)
            </label>
            <div className="flex gap-2">
              <input 
                type="text" 
                value={naturalLanguagePrompt}
                onChange={(e) => setNaturalLanguagePrompt(e.target.value)}
                placeholder="e.g., Show me all active users who logged in today..."
                className="flex-1 bg-slate-950 border border-slate-700 rounded-md px-3 py-2 text-sm text-white focus:outline-none focus:border-blue-500"
                onKeyDown={(e) => e.key === 'Enter' && handleGenerateSql()}
              />
              <button 
                onClick={handleGenerateSql}
                disabled={isGenerating}
                className="px-4 py-2 bg-blue-600/20 text-blue-400 border border-blue-600/50 rounded-md text-sm font-medium hover:bg-blue-600/30 transition-colors disabled:opacity-50"
              >
                {isGenerating ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Generate'}
              </button>
            </div>
          </div>

          {/* SQL Text Area */}
          <div className="flex-1 relative bg-[#0d1117]">
            <textarea
              value={sql}
              onChange={(e) => setSql(e.target.value)}
              className="w-full h-full bg-transparent text-slate-200 font-mono text-sm p-6 resize-none focus:outline-none custom-scrollbar"
              placeholder="SELECT * FROM users LIMIT 10;"
              spellCheck={false}
            />
            <div className="absolute bottom-4 right-6 text-xs text-slate-600 font-mono">
              PostgreSQL Mode
            </div>
          </div>
        </div>

        {/* Results Area */}
        <div className="flex-1 bg-slate-900 flex flex-col overflow-hidden h-[50vh] lg:h-auto border-t lg:border-t-0 border-slate-800">
          <div className="px-4 py-2 bg-slate-800/50 border-b border-slate-800 flex justify-between items-center">
            <span className="text-xs font-semibold text-slate-400 uppercase">Query Results</span>
            {result && (
              <span className="text-xs font-mono text-emerald-400">{result.durationMs}ms</span>
            )}
          </div>

          <div className="flex-1 overflow-auto custom-scrollbar p-4">
            {error && (
              <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-lg flex items-start gap-3">
                <AlertTriangle className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
                <div className="text-sm text-red-200 font-mono">{error}</div>
              </div>
            )}

            {!result && !error && (
              <div className="h-full flex flex-col items-center justify-center text-slate-600">
                <Terminal className="w-12 h-12 mb-4 opacity-20" />
                <p className="text-sm">Run a query to see results here</p>
              </div>
            )}

            {result && (
              <div className="border border-slate-700 rounded-lg overflow-hidden">
                <table className="w-full text-left border-collapse">
                  <thead className="bg-slate-800">
                    <tr>
                      {result.columns.map((col, i) => (
                        <th key={i} className="px-4 py-2 text-xs font-medium text-slate-400 border-b border-slate-700 border-r border-slate-700/50 last:border-r-0 font-mono">
                          {col}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800 bg-slate-900">
                    {result.rows.map((row, i) => (
                      <tr key={i} className="hover:bg-slate-800/50">
                        {row.map((cell, j) => (
                          <td key={j} className="px-4 py-2 text-sm text-slate-300 border-r border-slate-800 last:border-r-0 font-mono whitespace-nowrap">
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default QueryConsole;
