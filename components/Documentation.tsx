import React from 'react';
import { Terminal, AlertCircle, CheckCircle, Command, Server, Shield } from 'lucide-react';

const Documentation: React.FC = () => {
  return (
    <div className="p-8 max-w-4xl mx-auto space-y-12 pb-20">
      {/* Header */}
      <div className="border-b border-slate-800 pb-8">
        <h1 className="text-3xl font-bold text-white mb-4">Agent Installation Guide</h1>
        <p className="text-lg text-slate-400 leading-relaxed">
          The dbTeammate Agent is a lightweight Python application that establishes a secure, outbound-only WebSocket tunnel from your infrastructure to our cloud. This allows you to execute queries against your private databases without opening inbound firewall ports.
        </p>
      </div>

      {/* Section 1: Prerequisites */}
      <section className="space-y-6">
        <h2 className="text-xl font-semibold text-white flex items-center gap-3">
          <div className="p-1.5 bg-blue-500/10 rounded-md">
            <CheckCircle className="w-5 h-5 text-blue-400" />
          </div>
          1. Prerequisites
        </h2>
        <ul className="space-y-3 text-slate-300 list-disc list-inside pl-2">
          <li><strong className="text-white">Python 3.10</strong> or higher installed on the host machine.</li>
          <li>Network access to allow outbound HTTPS/WSS connections to <code className="bg-slate-800 px-1.5 py-0.5 rounded text-sm text-blue-300">api.dbteammate.io</code>.</li>
          <li>A running PostgreSQL instance reachable from the host machine.</li>
          <li>A valid Agent ID and Auth Token (generated in the Agent Setup tab).</li>
        </ul>
      </section>

      {/* Section 2: Installation */}
      <section className="space-y-6">
        <h2 className="text-xl font-semibold text-white flex items-center gap-3">
          <div className="p-1.5 bg-emerald-500/10 rounded-md">
            <Terminal className="w-5 h-5 text-emerald-400" />
          </div>
          2. Install Dependencies
        </h2>
        <p className="text-slate-400">
          The agent requires the <code className="text-slate-200">websocket-client</code> library for the tunnel and <code className="text-slate-200">psycopg2</code> for database connectivity.
        </p>
        
        <div className="bg-slate-900 border border-slate-800 rounded-lg overflow-hidden">
            <div className="flex items-center justify-between px-4 py-2 bg-slate-950 border-b border-slate-800">
                <span className="text-xs text-slate-500 font-mono">Terminal</span>
            </div>
            <div className="p-4 font-mono text-sm text-slate-300">
                <p className="mb-2"><span className="text-blue-400">$</span> pip install websocket-client psycopg2-binary</p>
            </div>
        </div>
        <div className="p-4 bg-amber-500/5 border border-amber-500/10 rounded-lg flex gap-3">
            <AlertCircle className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
            <p className="text-sm text-amber-200/80">
                <strong>Note:</strong> We recommend <code className="text-amber-100">psycopg2-binary</code> for ease of installation. For production environments, building <code className="text-amber-100">psycopg2</code> from source is often recommended if you have the build tools installed.
            </p>
        </div>
      </section>

      {/* Section 3: Configuration */}
      <section className="space-y-6">
        <h2 className="text-xl font-semibold text-white flex items-center gap-3">
          <div className="p-1.5 bg-purple-500/10 rounded-md">
            <Command className="w-5 h-5 text-purple-400" />
          </div>
          3. Configuration
        </h2>
        <p className="text-slate-400">
            You can configure the agent either by editing the script directly (as done in the Agent Setup wizard) or by setting environment variables. Environment variables are recommended for production containerized deployments.
        </p>

        <div className="overflow-x-auto custom-scrollbar">
            <table className="w-full text-left text-sm">
                <thead className="bg-slate-900/50 border-b border-slate-800">
                    <tr>
                        <th className="px-4 py-3 font-semibold text-slate-300">Variable</th>
                        <th className="px-4 py-3 font-semibold text-slate-300">Description</th>
                        <th className="px-4 py-3 font-semibold text-slate-300">Example</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-slate-800">
                    <tr>
                        <td className="px-4 py-3 font-mono text-blue-400">AGENT_ID</td>
                        <td className="px-4 py-3 text-slate-400">Unique identifier for this agent.</td>
                        <td className="px-4 py-3 text-slate-500 font-mono">usr-123-prod</td>
                    </tr>
                    <tr>
                        <td className="px-4 py-3 font-mono text-blue-400">AUTH_TOKEN</td>
                        <td className="px-4 py-3 text-slate-400">Secret JWT for authentication.</td>
                        <td className="px-4 py-3 text-slate-500 font-mono">sk_live_...</td>
                    </tr>
                    <tr>
                        <td className="px-4 py-3 font-mono text-blue-400">PG_CONN_STRING</td>
                        <td className="px-4 py-3 text-slate-400">LibPQ-style connection string. Required if not embedded in script.</td>
                        <td className="px-4 py-3 text-slate-500 font-mono">postgresql://user:pass@localhost:5432/db</td>
                    </tr>
                </tbody>
            </table>
        </div>
      </section>

      {/* Section 4: Deployment */}
      <section className="space-y-6">
        <h2 className="text-xl font-semibold text-white flex items-center gap-3">
          <div className="p-1.5 bg-slate-700 rounded-md">
            <Server className="w-5 h-5 text-slate-300" />
          </div>
          4. Production Deployment (Systemd)
        </h2>
        <p className="text-slate-400">
            To ensure the agent runs continuously and restarts on failure, create a systemd service file at <code className="text-slate-200">/etc/systemd/system/dbteammate.service</code>:
        </p>

        <div className="bg-slate-900 border border-slate-800 rounded-lg overflow-hidden">
            <div className="flex items-center justify-between px-4 py-2 bg-slate-950 border-b border-slate-800">
                <span className="text-xs text-slate-500 font-mono">/etc/systemd/system/dbteammate.service</span>
            </div>
            <pre className="p-4 font-mono text-sm text-slate-300 overflow-x-auto custom-scrollbar">
{`[Unit]
Description=dbTeammate Reverse Proxy Agent
After=network.target

[Service]
Type=simple
User=dbteammate
WorkingDirectory=/opt/dbteammate
ExecStart=/usr/bin/python3 /opt/dbteammate/agent.py
Restart=always
RestartSec=5
Environment="AGENT_ID=usr-123-prod"
Environment="AUTH_TOKEN=sk_live_..."
Environment="PG_CONN_STRING=postgresql://user:pass@localhost:5432/db"

[Install]
WantedBy=multi-user.target`}
            </pre>
        </div>
        
        <p className="text-slate-400">Then enable and start the service:</p>
        
         <div className="bg-slate-900 border border-slate-800 rounded-lg overflow-hidden">
            <div className="p-4 font-mono text-sm text-slate-300">
                <p className="mb-2"><span className="text-blue-400">$</span> sudo systemctl daemon-reload</p>
                <p className="mb-2"><span className="text-blue-400">$</span> sudo systemctl enable dbteammate</p>
                <p><span className="text-blue-400">$</span> sudo systemctl start dbteammate</p>
            </div>
        </div>
      </section>
      
      {/* Section 5: Security */}
      <section className="space-y-6 pt-8 border-t border-slate-800">
        <h2 className="text-xl font-semibold text-white flex items-center gap-3">
          <div className="p-1.5 bg-red-500/10 rounded-md">
            <Shield className="w-5 h-5 text-red-400" />
          </div>
          Security Best Practices
        </h2>
         <ul className="space-y-3 text-slate-400">
            <li className="flex gap-3">
                <CheckCircle className="w-5 h-5 text-emerald-500 shrink-0" />
                <span>Create a dedicated PostgreSQL user for the agent with <strong>read-only</strong> permissions if you only intend to run SELECT queries.</span>
            </li>
            <li className="flex gap-3">
                <CheckCircle className="w-5 h-5 text-emerald-500 shrink-0" />
                <span>Restrict the agent's database user to specific schemas or tables using <code className="text-slate-300 text-xs bg-slate-800 px-1 py-0.5 rounded">GRANT SELECT ON TABLE ...</code>.</span>
            </li>
            <li className="flex gap-3">
                <CheckCircle className="w-5 h-5 text-emerald-500 shrink-0" />
                <span>Do not hardcode the <code className="text-slate-300 text-xs bg-slate-800 px-1 py-0.5 rounded">AUTH_TOKEN</code> in the script if committing to version control. Use environment variables.</span>
            </li>
         </ul>
      </section>
    </div>
  );
};

export default Documentation;