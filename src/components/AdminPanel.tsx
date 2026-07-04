import React, { useState } from 'react';
import { User, Property, HomeService, SystemLog } from '../types';
import { ShieldCheck, Users, Activity, ToggleLeft, ToggleRight, Trash2, ClipboardList, AlertCircle, Sparkles, Database, Plus, RefreshCw, Key } from 'lucide-react';

interface AdminPanelProps {
  users: User[];
  properties: Property[];
  services: HomeService[];
  logs: SystemLog[];
  onToggleUserVerification: (id: string) => void;
  onAddLog: (action: string, level: string) => void;
}

export default function AdminPanel({
  users,
  properties,
  services,
  logs,
  onToggleUserVerification,
  onAddLog
}: AdminPanelProps) {
  const [activeTab, setActiveTab] = useState<'users' | 'listings' | 'logs'>('users');
  const [newLogAction, setNewLogAction] = useState('Audit: Manual platform security validation run.');
  const [newLogLevel, setNewLogLevel] = useState<'INFO' | 'WARNING' | 'ERROR'>('INFO');

  const totalUsers = users.length;
  const totalStays = properties.length;
  const totalServices = services.length;

  const handleCreateLogSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newLogAction.trim()) return;
    onAddLog(newLogAction, newLogLevel);
    setNewLogAction('');
  };

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 animate-in fade-in" id="admin-panel-container">
      
      {/* Metrics board */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8" id="admin-kpi-grid">
        <div className="bg-white border border-slate-200 p-5 rounded-2xl flex items-center justify-between shadow-sm">
          <div>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">Registered Accounts</span>
            <p className="text-2xl font-extrabold text-slate-900 mt-1">{totalUsers}</p>
            <span className="text-[10px] text-slate-400 font-semibold mt-1 block">JWT Secure authenticated</span>
          </div>
          <div className="h-11 w-11 rounded-xl bg-slate-900 text-white flex items-center justify-center">
            <Users className="h-5 w-5" />
          </div>
        </div>

        <div className="bg-white border border-slate-200 p-5 rounded-2xl flex items-center justify-between shadow-sm">
          <div>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">Stay Listings</span>
            <p className="text-2xl font-extrabold text-slate-900 mt-1">{totalStays}</p>
            <span className="text-[10px] text-emerald-600 font-bold mt-1 block">100% KYC verified owners</span>
          </div>
          <div className="h-11 w-11 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
            <ShieldCheck className="h-5 w-5" />
          </div>
        </div>

        <div className="bg-white border border-slate-200 p-5 rounded-2xl flex items-center justify-between shadow-sm">
          <div>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">Service Technicians</span>
            <p className="text-2xl font-extrabold text-slate-900 mt-1">{totalServices}</p>
            <span className="text-[10px] text-slate-400 font-semibold mt-1 block">AC/Cleaning/Laundry</span>
          </div>
          <div className="h-11 w-11 rounded-xl bg-slate-50 text-slate-700 flex items-center justify-center">
            <ClipboardList className="h-5 w-5" />
          </div>
        </div>

        <div className="bg-white border border-slate-200 p-5 rounded-2xl flex items-center justify-between shadow-sm">
          <div>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">DB Status</span>
            <p className="text-2xl font-extrabold text-emerald-600 mt-1">ONLINE</p>
            <span className="text-[10px] text-slate-400 font-semibold mt-1 block">Cloud SQL MySQL 8.0</span>
          </div>
          <div className="h-11 w-11 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
            <Database className="h-5 w-5" />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Navigation Tabs */}
        <div className="lg:col-span-3 space-y-1">
          {[
            { id: 'users', label: 'User Management', desc: 'Verify or suspend landlords' },
            { id: 'listings', label: 'Accommodation Hub', desc: 'Moderate active properties' },
            { id: 'logs', label: 'Server & Security Logs', desc: 'Realtime telemetries / audits' }
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id as any)}
              className={`w-full flex flex-col items-start px-4 py-3 rounded-xl text-left transition-all ${
                activeTab === item.id
                  ? 'bg-slate-900 text-white shadow-lg'
                  : 'hover:bg-slate-50 text-slate-700'
              }`}
            >
              <span className="text-xs font-bold">{item.label}</span>
              <span className={`text-[10px] ${activeTab === item.id ? 'text-slate-300' : 'text-slate-400'}`}>
                {item.desc}
              </span>
            </button>
          ))}
        </div>

        {/* Tab workspace panel */}
        <div className="lg:col-span-9 bg-white border border-slate-200 rounded-3xl p-6 shadow-sm min-h-[400px]">
          
          {/* TAB 1: User Directory List */}
          {activeTab === 'users' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center border-b border-slate-100 pb-3">
                <h3 className="text-sm font-extrabold text-slate-900 uppercase tracking-wide">Platform Accounts</h3>
                <span className="text-xs text-slate-500 font-semibold">{users.length} Users</span>
              </div>

              <div className="space-y-4">
                {users.map((u) => (
                  <div
                    key={u.id}
                    className="flex items-center justify-between border border-slate-150 p-4 rounded-xl hover:border-slate-300 transition-all"
                  >
                    <div className="flex items-center space-x-3.5">
                      <img
                        src={u.avatar}
                        alt={u.name}
                        className="h-10 w-10 rounded-full object-cover"
                      />
                      <div>
                        <h4 className="text-xs font-extrabold text-slate-900">{u.name}</h4>
                        <p className="text-[10px] text-slate-400 font-mono">Email: {u.email} • Role: {u.role}</p>
                      </div>
                    </div>

                    <div className="flex items-center space-x-4">
                      <div className="text-right">
                        <span className={`inline-flex rounded px-1.5 py-0.5 text-[9px] font-extrabold tracking-wider ${
                          u.isVerified ? 'bg-emerald-50 text-emerald-700' : 'bg-red-50 text-red-700'
                        }`}>
                          {u.isVerified ? 'KYC VERIFIED' : 'KYC PENDING'}
                        </span>
                        <p className="text-[10px] text-slate-400 font-semibold mt-0.5">Wallet: ${u.walletBalance.toFixed(2)}</p>
                      </div>

                      <button
                        onClick={() => onToggleUserVerification(u.id)}
                        className="text-xs font-bold text-blue-600 hover:underline px-2.5 py-1 rounded border border-blue-200 bg-blue-50/20"
                      >
                        Toggle KYC
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 2: Stay moderation list */}
          {activeTab === 'listings' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center border-b border-slate-100 pb-3">
                <h3 className="text-sm font-extrabold text-slate-900 uppercase tracking-wide">Stay Moderation</h3>
                <span className="text-xs text-slate-500 font-semibold">{properties.length} Active Stays</span>
              </div>

              <div className="space-y-3">
                {properties.map((p) => (
                  <div key={p.id} className="flex items-center justify-between border border-slate-150 p-4 rounded-xl">
                    <div className="flex items-center space-x-3">
                      <img src={p.images[0]} alt="" className="h-10 w-12 rounded object-cover" />
                      <div>
                        <p className="text-xs font-bold text-slate-900">{p.title}</p>
                        <p className="text-[10px] text-slate-400 font-mono">{p.type} • {p.city}</p>
                      </div>
                    </div>

                    <div className="flex items-center space-x-4">
                      <span className="text-xs font-extrabold text-slate-900">${p.price}/mo</span>
                      <span className="text-[10px] font-bold bg-slate-100 text-slate-700 px-2 py-0.5 rounded">
                        {p.availability}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 3: System logs audit and telemetry */}
          {activeTab === 'logs' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center border-b border-slate-100 pb-3">
                <h3 className="text-sm font-extrabold text-slate-900 uppercase tracking-wide">Server Security Logs</h3>
                
                <div className="flex items-center space-x-1.5 text-xs text-slate-500 font-semibold">
                  <span className="flex h-2 w-2 rounded-full bg-emerald-500 animate-ping"></span>
                  <span>Syslog connection established</span>
                </div>
              </div>

              {/* Form to append manual log */}
              <form onSubmit={handleCreateLogSubmit} className="flex gap-2.5">
                <input
                  type="text"
                  required
                  placeholder="Record custom security audit checkpoint logs..."
                  value={newLogAction}
                  onChange={(e) => setNewLogAction(e.target.value)}
                  className="flex-1 text-xs rounded-lg border border-slate-200 px-3 py-2 text-slate-700 focus:outline-none"
                />
                
                <select
                  value={newLogLevel}
                  onChange={(e: any) => setNewLogLevel(e.target.value)}
                  className="text-xs rounded-lg border border-slate-200 px-2 py-1 bg-white cursor-pointer"
                >
                  <option value="INFO">INFO</option>
                  <option value="WARNING">WARNING</option>
                  <option value="ERROR">ERROR</option>
                </select>

                <button
                  type="submit"
                  className="px-4 py-2 text-xs font-bold rounded-lg bg-slate-900 text-white flex items-center space-x-1"
                >
                  <Plus className="h-4 w-4" />
                  <span>Log</span>
                </button>
              </form>

              {/* logs display */}
              <div className="rounded-xl border border-slate-150 bg-slate-950 p-4 font-mono text-[10px] text-slate-300 space-y-2.5 max-h-80 overflow-y-auto">
                {logs.map((log) => (
                  <div key={log.id} className="flex items-start space-x-2">
                    <span className="text-slate-500 shrink-0">[{log.timestamp}]</span>
                    <span className={`font-bold shrink-0 ${
                      log.level === 'ERROR' ? 'text-red-500' : log.level === 'WARN' ? 'text-amber-500' : 'text-blue-400'
                    }`}>
                      [{log.level}]
                    </span>
                    <span className="text-slate-100 leading-normal">{log.message}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>

      </div>
    </section>
  );
}
