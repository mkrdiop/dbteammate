
import React from 'react';
import { User, Lock, Key, Globe } from 'lucide-react';

const Settings: React.FC = () => {
  return (
    <div className="p-8 max-w-4xl mx-auto space-y-8">
      <h2 className="text-2xl font-bold text-white border-b border-slate-800 pb-6">Settings</h2>

      <div className="space-y-6">
        {/* Profile Section */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-blue-500/10 rounded-lg">
              <User className="w-5 h-5 text-blue-400" />
            </div>
            <h3 className="text-lg font-semibold text-white">Profile & Account</h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-400">Full Name</label>
              <input 
                type="text" 
                defaultValue="Admin User"
                className="w-full bg-slate-950 border border-slate-700 rounded-lg px-4 py-2 text-slate-200 text-sm focus:border-blue-500 outline-none" 
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-400">Email Address</label>
              <input 
                type="email" 
                defaultValue="admin@company.com"
                className="w-full bg-slate-950 border border-slate-700 rounded-lg px-4 py-2 text-slate-200 text-sm focus:border-blue-500 outline-none" 
              />
            </div>
          </div>
        </div>

        {/* API Keys Section */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
          <div className="flex items-center gap-3 mb-6">
             <div className="p-2 bg-purple-500/10 rounded-lg">
              <Key className="w-5 h-5 text-purple-400" />
            </div>
            <h3 className="text-lg font-semibold text-white">API Keys</h3>
          </div>
          
          <div className="flex items-center justify-between p-4 bg-slate-950 rounded-lg border border-slate-800">
            <div>
              <p className="text-sm font-medium text-slate-300">Production Key</p>
              <p className="text-xs text-slate-500 font-mono mt-1">sk_live_********************8a9s</p>
            </div>
            <button className="px-3 py-1.5 text-xs font-medium text-red-400 hover:text-red-300 hover:bg-red-400/10 rounded transition-colors">
              Revoke
            </button>
          </div>
        </div>

        {/* Organization Section */}
         <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
          <div className="flex items-center gap-3 mb-6">
             <div className="p-2 bg-emerald-500/10 rounded-lg">
              <Globe className="w-5 h-5 text-emerald-400" />
            </div>
            <h3 className="text-lg font-semibold text-white">Organization</h3>
          </div>
          
           <div className="space-y-2">
              <label className="text-sm font-medium text-slate-400">Company Name</label>
              <input 
                type="text" 
                defaultValue="Acme Corp"
                className="w-full bg-slate-950 border border-slate-700 rounded-lg px-4 py-2 text-slate-200 text-sm focus:border-blue-500 outline-none" 
              />
            </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;
