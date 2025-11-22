import React from 'react';
import { Agent } from '../types';
import { Server, Activity, Clock, Wifi, WifiOff, AlertCircle } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';

interface DashboardProps {
  agents: Agent[];
}

const data = [
  { name: '00:00', queries: 40 },
  { name: '04:00', queries: 30 },
  { name: '08:00', queries: 200 },
  { name: '12:00', queries: 278 },
  { name: '16:00', queries: 189 },
  { name: '20:00', queries: 239 },
];

const Dashboard: React.FC<DashboardProps> = ({ agents }) => {
  return (
    <div className="p-8 space-y-8 max-w-7xl mx-auto">
      <div>
        <h2 className="text-2xl font-bold text-white mb-1">Network Overview</h2>
        <p className="text-slate-400">Real-time status of your database reverse proxies.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-slate-900/50 p-5 rounded-xl border border-slate-800 backdrop-blur-sm">
          <div className="flex justify-between items-start mb-4">
            <div className="p-2 bg-blue-500/10 rounded-lg">
              <Server className="w-5 h-5 text-blue-400" />
            </div>
            <span className="text-xs font-mono text-blue-400 bg-blue-400/10 px-2 py-1 rounded">+2 new</span>
          </div>
          <h3 className="text-3xl font-bold text-white">{agents.length}</h3>
          <p className="text-sm text-slate-400 mt-1">Connected Agents</p>
        </div>

        <div className="bg-slate-900/50 p-5 rounded-xl border border-slate-800 backdrop-blur-sm">
          <div className="flex justify-between items-start mb-4">
            <div className="p-2 bg-emerald-500/10 rounded-lg">
              <Activity className="w-5 h-5 text-emerald-400" />
            </div>
            <span className="text-xs font-mono text-emerald-400 bg-emerald-400/10 px-2 py-1 rounded">99.9%</span>
          </div>
          <h3 className="text-3xl font-bold text-white">24ms</h3>
          <p className="text-sm text-slate-400 mt-1">Avg. Query Latency</p>
        </div>

        <div className="bg-slate-900/50 p-5 rounded-xl border border-slate-800 backdrop-blur-sm">
          <div className="flex justify-between items-start mb-4">
            <div className="p-2 bg-purple-500/10 rounded-lg">
              <Clock className="w-5 h-5 text-purple-400" />
            </div>
          </div>
          <h3 className="text-3xl font-bold text-white">1.2k</h3>
          <p className="text-sm text-slate-400 mt-1">Queries Today</p>
        </div>
        
         <div className="bg-slate-900/50 p-5 rounded-xl border border-slate-800 backdrop-blur-sm">
          <div className="flex justify-between items-start mb-4">
             <div className="p-2 bg-orange-500/10 rounded-lg">
              <AlertCircle className="w-5 h-5 text-orange-400" />
            </div>
          </div>
          <h3 className="text-3xl font-bold text-white">0</h3>
          <p className="text-sm text-slate-400 mt-1">Security Alerts</p>
        </div>
      </div>

      {/* Main Content Split */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Agent List */}
        <div className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-xl overflow-hidden flex flex-col">
          <div className="p-5 border-b border-slate-800 flex justify-between items-center">
            <h3 className="font-semibold text-white">Active Agents</h3>
            <button className="text-sm text-blue-400 hover:text-blue-300">Refresh List</button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-slate-900/50 border-b border-slate-800">
                  <th className="px-5 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Agent ID</th>
                  <th className="px-5 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Status</th>
                  <th className="px-5 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Region</th>
                  <th className="px-5 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Database</th>
                  <th className="px-5 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Heartbeat</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {agents.map((agent) => (
                  <tr key={agent.id} className="hover:bg-slate-800/50 transition-colors">
                    <td className="px-5 py-4 font-mono text-sm text-slate-300">{agent.name}</td>
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2">
                        {agent.status === 'online' ? (
                           <Wifi className="w-4 h-4 text-emerald-500" />
                        ) : agent.status === 'offline' ? (
                           <WifiOff className="w-4 h-4 text-slate-500" />
                        ) : (
                            <Activity className="w-4 h-4 text-amber-500" />
                        )}
                        <span className={`text-sm capitalize ${
                          agent.status === 'online' ? 'text-emerald-400' : 
                          agent.status === 'offline' ? 'text-slate-500' : 'text-amber-400'
                        }`}>
                          {agent.status}
                        </span>
                      </div>
                    </td>
                    <td className="px-5 py-4 text-sm text-slate-400">{agent.region}</td>
                    <td className="px-5 py-4 text-sm text-slate-400">{agent.database}</td>
                    <td className="px-5 py-4 text-sm font-mono text-slate-500">{agent.lastHeartbeat}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Query Volume Chart */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 flex flex-col">
          <h3 className="font-semibold text-white mb-6">Query Volume (24h)</h3>
          <div className="h-64 w-full">
             <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data}>
                <XAxis 
                  dataKey="name" 
                  stroke="#64748b" 
                  fontSize={12} 
                  tickLine={false} 
                  axisLine={false} 
                />
                <YAxis 
                  stroke="#64748b" 
                  fontSize={12} 
                  tickLine={false} 
                  axisLine={false} 
                  tickFormatter={(value) => `${value}`} 
                />
                <Tooltip 
                  cursor={{fill: '#1e293b'}}
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', color: '#f8fafc' }}
                />
                <Bar dataKey="queries" radius={[4, 4, 0, 0]}>
                   {data.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill="#3b82f6" />
                    ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;