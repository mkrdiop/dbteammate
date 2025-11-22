
import React, { useState } from 'react';
import { Copy, Check, Download, RefreshCw, Shield, Terminal, Database } from 'lucide-react';
import { PYTHON_AGENT_SCRIPT } from '../constants';
import { View } from '../types';

interface AgentSetupProps {
  onNavigate: (view: View) => void;
}

const AgentSetup: React.FC<AgentSetupProps> = ({ onNavigate }) => {
  const [copied, setCopied] = useState(false);
  const [generatedToken, setGeneratedToken] = useState('sk_live_7x9d8f7s6d5g4h3j2k1l0');
  const [pgConnString, setPgConnString] = useState('');

  const agentId = "usr-new-agent-01";

  const handleCopy = () => {
    navigator.clipboard.writeText(getScript());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const element = document.createElement("a");
    const file = new Blob([getScript()], {type: 'text/x-python'});
    element.href = URL.createObjectURL(file);
    element.download = "agent.py";
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  const handleRegenerateToken = () => {
    // Mock token regeneration
    setGeneratedToken('sk_live_' + Math.random().toString(36).substring(2, 15));
  };

  const getScript = () => {
    let script = PYTHON_AGENT_SCRIPT;
    
    // Inject Agent ID
    script = script.replace(
      "AGENT_ID = os.environ.get('AGENT_ID')",
      `AGENT_ID = "${agentId}"`
    );

    // Inject Auth Token
    script = script.replace(
      "AUTH_TOKEN = os.environ.get('AUTH_TOKEN')",
      `AUTH_TOKEN = "${generatedToken}"`
    );

    // Inject PG Connection String if provided
    if (pgConnString.trim()) {
      script = script.replace(
        "PG_CONN_STRING = os.environ.get('PG_CONN_STRING')",
        `PG_CONN_STRING = "${pgConnString.trim()}"`
      );
    }
    return script;
  };

  const scriptContent = getScript();

  return (
    <div className="p-8 max-w-5xl mx-auto space-y-8">
      <div>
        <h2 className="text-2xl font-bold text-white mb-2">Deploy New Agent</h2>
        <p className="text-slate-400">Configure and download the Python Reverse Proxy Agent to securely connect your private database.</p>
      </div>

      {/* Configuration Card */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 space-y-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2 bg-purple-500/10 rounded-lg">
            <Shield className="w-5 h-5 text-purple-400" />
          </div>
          <h3 className="text-lg font-semibold text-white">1. Agent Credentials</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-400">Agent ID</label>
            <input 
              readOnly 
              value={agentId}
              className="w-full bg-slate-950 border border-slate-700 rounded-lg px-4 py-2.5 text-slate-200 font-mono text-sm focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 outline-none" 
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-400">Auth Token</label>
            <div className="flex gap-2">
              <input 
                readOnly 
                value={generatedToken}
                className="flex-1 bg-slate-950 border border-slate-700 rounded-lg px-4 py-2.5 text-slate-200 font-mono text-sm focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 outline-none" 
              />
              <button 
                onClick={handleRegenerateToken}
                className="p-2.5 bg-slate-800 border border-slate-700 rounded-lg text-slate-400 hover:text-white hover:border-slate-600 transition-all"
                title="Regenerate Token"
              >
                <RefreshCw className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        <div className="space-y-2 pt-2 border-t border-slate-800/50 mt-2">
           <div className="flex items-center gap-2 mb-1">
             <Database className="w-4 h-4 text-slate-400" />
             <label className="text-sm font-medium text-slate-400">Local Database Connection (Optional)</label>
           </div>
           <input 
              value={pgConnString}
              onChange={(e) => setPgConnString(e.target.value)}
              placeholder="postgresql://user:password@localhost:5432/dbname"
              className="w-full bg-slate-950 border border-slate-700 rounded-lg px-4 py-2.5 text-slate-200 font-mono text-sm focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 outline-none placeholder:text-slate-600" 
            />
            <p className="text-xs text-slate-500">
              Enter your local PostgreSQL connection string to embed it directly into the script below. 
              Leave empty to use environment variables.
            </p>
        </div>
        
        <div className="bg-amber-500/5 border border-amber-500/20 rounded-lg p-4">
          <p className="text-amber-200/80 text-sm">
            <strong>Security Note:</strong> The Auth Token is only shown once. Store it securely in your environment variables.
          </p>
        </div>
      </div>

      {/* Code Viewer Card */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden flex flex-col">
        <div className="p-4 border-b border-slate-800 bg-slate-950 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="p-1.5 bg-blue-500/10 rounded-md">
              <Terminal className="w-4 h-4 text-blue-400" />
            </div>
            <span className="text-sm font-mono text-slate-300">agent.py</span>
          </div>
          <div className="flex gap-2">
            <button 
              onClick={handleCopy}
              className="flex items-center gap-2 px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-medium rounded transition-colors border border-slate-700"
            >
              {copied ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
              {copied ? 'Copied' : 'Copy Code'}
            </button>
            <button 
              onClick={handleDownload}
              className="flex items-center gap-2 px-3 py-1.5 bg-blue-600 hover:bg-blue-500 text-white text-xs font-medium rounded transition-colors"
            >
              <Download className="w-3 h-3" />
              Download
            </button>
          </div>
        </div>

        <div className="relative group">
           <pre className="bg-[#0d1117] text-slate-300 p-6 overflow-x-auto text-sm font-mono leading-relaxed custom-scrollbar h-[600px]">
<code>{scriptContent}</code>
           </pre>
        </div>
      </div>
      
      <div className="flex justify-center pb-8">
        <p className="text-slate-500 text-sm">
            Need help? Check out the <button onClick={() => onNavigate(View.DOCS)} className="text-blue-400 hover:underline">documentation</button> or join our Slack community.
        </p>
      </div>
    </div>
  );
};

export default AgentSetup;
