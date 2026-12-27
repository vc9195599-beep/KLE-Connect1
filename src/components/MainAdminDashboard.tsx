/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { UserProfile, AuditLog, ErrorLog } from '../types';
import { Card } from './ui/Card';
import { Button } from './ui/Button';
import { Badge } from './ui/Badge';
import { Input } from './ui/Input';
import { SuccessBanner } from './ui/States';
import { Shield, Users, BarChart3, Activity, AlertTriangle, FileText, Settings, CheckCircle2, Search } from 'lucide-react';

interface MainAdminDashboardProps {
  currentUser: UserProfile;
  users: Record<string, UserProfile>;
  auditLogs: AuditLog[];
  errorLogs: ErrorLog[];
  onUpdateUserRole: (userId: string, newRole: UserProfile['role']) => void;
  onToggleUserStatus: (userId: string) => void;
}

export const MainAdminDashboard: React.FC<MainAdminDashboardProps> = ({
  currentUser,
  users,
  auditLogs,
  errorLogs,
  onUpdateUserRole,
  onToggleUserStatus
}) => {
  const [activeAdminTab, setActiveAdminTab] = useState<'overview' | 'users' | 'roles' | 'analytics' | 'monitoring' | 'errors' | 'audit' | 'settings'>('overview');
  const [searchTerm, setSearchTerm] = useState('');
  const [settingsSaved, setSettingsSaved] = useState(false);

  const userList = Array.from(new Map(Object.values(users).map(u => [u.id, u])).values());
  const totalUsers = userList.length;
  const totalStudents = userList.filter(u => u.role === 'student').length;
  const totalProfessors = userList.filter(u => u.role === 'professor').length;
  const activeUsers = userList.filter(u => u.status === 'active').length;
  const deactivatedUsers = userList.filter(u => u.status === 'deactivated').length;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-[#102A56] to-slate-900 rounded-3xl p-6 sm:p-8 text-white shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <div className="text-[#F97316] text-xs font-bold uppercase tracking-wider mb-2">Main Admin Dashboard • Platform Governance</div>
          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight">{currentUser.name}</h1>
          <p className="text-blue-100 text-sm mt-1">KLE Society Central Administration | Global Platform Oversight</p>
        </div>
        <div className="bg-white/10 backdrop-blur-md border border-white/20 px-5 py-4 rounded-2xl flex items-center space-x-4">
          <div className="p-3 bg-[#F97316] rounded-xl text-white">
            <Shield className="w-6 h-6" />
          </div>
          <div>
            <div className="text-xs text-blue-200">Active Platform Users</div>
            <div className="text-2xl font-black">{activeUsers} Accounts</div>
          </div>
        </div>
      </div>

      {/* Admin Navigation Tabs */}
      <div className="flex flex-wrap items-center gap-2 border-b border-slate-200 pb-4">
        {[
          { id: 'overview', label: 'Overview', icon: BarChart3 },
          { id: 'users', label: 'User Management', icon: Users },
          { id: 'roles', label: 'Role Management', icon: Shield },
          { id: 'analytics', label: 'Analytics', icon: BarChart3 },
          { id: 'monitoring', label: 'System Monitoring', icon: Activity },
          { id: 'errors', label: 'Error Logs', icon: AlertTriangle },
          { id: 'audit', label: 'Activity Logs', icon: FileText },
          { id: 'settings', label: 'Platform Settings', icon: Settings }
        ].map(tab => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveAdminTab(tab.id as any)}
              className={`px-4 py-2.5 rounded-2xl font-bold text-xs transition-all flex items-center space-x-1.5 ${
                activeAdminTab === tab.id ? 'bg-[#102A56] text-white shadow' : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* SECTION 1: OVERVIEW */}
      {activeAdminTab === 'overview' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="p-6 flex items-center space-x-4">
              <div className="p-4 bg-blue-50 text-[#102A56] rounded-2xl"><Users className="w-6 h-6" /></div>
              <div>
                <div className="text-xs text-slate-500 font-semibold">Total Users</div>
                <div className="text-2xl font-black text-slate-900">{totalUsers}</div>
              </div>
            </Card>
            <Card className="p-6 flex items-center space-x-4">
              <div className="p-4 bg-orange-50 text-[#F97316] rounded-2xl"><Users className="w-6 h-6" /></div>
              <div>
                <div className="text-xs text-slate-500 font-semibold">Total Students</div>
                <div className="text-2xl font-black text-slate-900">{totalStudents}</div>
              </div>
            </Card>
            <Card className="p-6 flex items-center space-x-4">
              <div className="p-4 bg-green-50 text-green-700 rounded-2xl"><Shield className="w-6 h-6" /></div>
              <div>
                <div className="text-xs text-slate-500 font-semibold">Total Professors</div>
                <div className="text-2xl font-black text-slate-900">{totalProfessors}</div>
              </div>
            </Card>
            <Card className="p-6 flex items-center space-x-4">
              <div className="p-4 bg-purple-50 text-purple-700 rounded-2xl"><Activity className="w-6 h-6" /></div>
              <div>
                <div className="text-xs text-slate-500 font-semibold">Active Accounts</div>
                <div className="text-2xl font-black text-slate-900">{activeUsers}</div>
              </div>
            </Card>
          </div>

          <Card className="p-6 sm:p-8 space-y-4">
            <h3 className="text-lg font-extrabold text-[#102A56]">System Health & Status</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
              <div className="bg-green-50 border border-green-200 p-4 rounded-2xl text-green-800 space-y-1">
                <div className="font-bold">Database Cluster (Simulated)</div>
                <div>Status: Online (99.98% Uptime)</div>
              </div>
              <div className="bg-green-50 border border-green-200 p-4 rounded-2xl text-green-800 space-y-1">
                <div className="font-bold">Authentication Service</div>
                <div>Status: Secure (JWT / Session Mock)</div>
              </div>
              <div className="bg-green-50 border border-green-200 p-4 rounded-2xl text-green-800 space-y-1">
                <div className="font-bold">File Storage</div>
                <div>Status: Operational (Posters & Exports)</div>
              </div>
            </div>
          </Card>
        </div>
      )}

      {/* SECTION 2: USER MANAGEMENT */}
      {activeAdminTab === 'users' && (
        <Card className="p-6 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h3 className="text-xl font-extrabold text-[#102A56]">User Account Management</h3>
              <p className="text-slate-600 text-sm">View, search, and manage user accounts across KLE Connect.</p>
            </div>
            <div className="relative w-full sm:w-72">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
              <input
                type="text"
                placeholder="Search users..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs"
              />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-700 border-b border-slate-200 font-bold">
                <tr>
                  <th className="p-3">Name</th>
                  <th className="p-3">Email</th>
                  <th className="p-3">Role</th>
                  <th className="p-3">Register No / Staff ID</th>
                  <th className="p-3">Status</th>
                  <th className="p-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {userList.filter(u => u.name.toLowerCase().includes(searchTerm.toLowerCase()) || u.email.toLowerCase().includes(searchTerm.toLowerCase())).map(u => (
                  <tr key={u.id} className="hover:bg-slate-50/50">
                    <td className="p-3 font-bold text-slate-900">{u.name}</td>
                    <td className="p-3 text-slate-600">{u.email}</td>
                    <td className="p-3"><Badge variant="primary">{u.role}</Badge></td>
                    <td className="p-3 text-slate-600">{u.registerNumber || u.staffId || 'N/A'}</td>
                    <td className="p-3">
                      <Badge variant={u.status === 'active' ? 'success' : 'danger'}>{u.status}</Badge>
                    </td>
                    <td className="p-3 text-right">
                      <Button onClick={() => onToggleUserStatus(u.id)} variant="secondary" size="sm">
                        {u.status === 'active' ? 'Deactivate' : 'Activate'}
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}

      {/* SECTION 3: ROLE MANAGEMENT */}
      {activeAdminTab === 'roles' && (
        <Card className="p-6 sm:p-8 space-y-6">
          <div>
            <h3 className="text-xl font-extrabold text-[#102A56]">Role & Permission Management</h3>
            <p className="text-slate-600 text-sm">Assign and review role privileges for platform users.</p>
          </div>

          <div className="space-y-4">
            {userList.map(u => (
              <div key={u.id} className="border border-slate-200 p-4 rounded-2xl flex items-center justify-between bg-slate-50/50">
                <div>
                  <span className="font-bold text-slate-900">{u.name}</span>
                  <div className="text-xs text-slate-500">{u.email} • Current Role: <b className="text-[#102A56] uppercase">{u.role}</b></div>
                </div>
                <div className="flex items-center space-x-2">
                  <select
                    value={u.role}
                    onChange={(e) => onUpdateUserRole(u.id, e.target.value as any)}
                    className="py-1.5 px-3 bg-white border border-slate-200 rounded-xl text-xs font-bold text-slate-700 focus:outline-none"
                  >
                    <option value="student">Student</option>
                    <option value="professor">Professor</option>
                    <option value="principal">Principal</option>
                    <option value="admin">Main Admin</option>
                  </select>
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* SECTION 4: ANALYTICS */}
      {activeAdminTab === 'analytics' && (
        <Card className="p-6 sm:p-8 space-y-6">
          <h3 className="text-xl font-extrabold text-[#102A56]">Platform Analytics & Usage Statistics</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-xs">
            <div className="bg-blue-50 border border-blue-200 p-5 rounded-2xl space-y-2">
              <div className="font-bold text-blue-900 text-sm">User Demographics</div>
              <div>Students: <b>{totalStudents}</b></div>
              <div>Professors: <b>{totalProfessors}</b></div>
              <div>Principals & Admins: <b>{totalUsers - totalStudents - totalProfessors}</b></div>
            </div>
            <div className="bg-orange-50 border border-orange-200 p-5 rounded-2xl space-y-2">
              <div className="font-bold text-orange-900 text-sm">Account Activity</div>
              <div>Active Accounts: <b>{activeUsers}</b></div>
              <div>Deactivated Accounts: <b>{deactivatedUsers}</b></div>
              <div>New Signups (This Month): <b>14</b></div>
            </div>
            <div className="bg-purple-50 border border-purple-200 p-5 rounded-2xl space-y-2">
              <div className="font-bold text-purple-900 text-sm">Engagement Metrics</div>
              <div>Event Registrations: <b>42</b></div>
              <div>Placement Views: <b>128</b></div>
              <div>AI Chatbot Queries: <b>310</b></div>
            </div>
          </div>
        </Card>
      )}

      {/* SECTION 5: SYSTEM MONITORING */}
      {activeAdminTab === 'monitoring' && (
        <Card className="p-6 sm:p-8 space-y-6">
          <h3 className="text-xl font-extrabold text-[#102A56]">System Monitoring & Performance</h3>
          <div className="space-y-4 text-xs">
            <div className="border border-slate-200 p-4 rounded-2xl flex justify-between items-center bg-slate-50">
              <div>
                <b>CPU Load Average (Simulated Node Container)</b>
                <div className="text-slate-500">1.2% utilization across 2 vCPUs</div>
              </div>
              <Badge variant="success">Normal</Badge>
            </div>
            <div className="border border-slate-200 p-4 rounded-2xl flex justify-between items-center bg-slate-50">
              <div>
                <b>Memory Consumption</b>
                <div className="text-slate-500">142 MB / 1024 MB allocated</div>
              </div>
              <Badge variant="success">Optimal</Badge>
            </div>
            <div className="border border-slate-200 p-4 rounded-2xl flex justify-between items-center bg-slate-50">
              <div>
                <b>API Request Latency</b>
                <div className="text-slate-500">Average response time: 24ms</div>
              </div>
              <Badge variant="success">Fast</Badge>
            </div>
          </div>
        </Card>
      )}

      {/* SECTION 6: ERROR LOGS */}
      {activeAdminTab === 'errors' && (
        <Card className="p-6 sm:p-8 space-y-6">
          <h3 className="text-xl font-extrabold text-[#102A56]">Application Error Logs</h3>
          <div className="space-y-3">
            {errorLogs.map(err => (
              <div key={err.id} className="border border-red-200 bg-red-50/50 p-4 rounded-2xl text-xs space-y-1">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-red-900">{err.errorCode}</span>
                  <Badge variant={err.severity === 'High' ? 'danger' : 'warning'}>{err.severity}</Badge>
                </div>
                <p className="text-slate-700">{err.message}</p>
                <div className="text-slate-400 font-mono text-[10px]">{err.path} • {err.timestamp}</div>
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* SECTION 7: ACTIVITY / AUDIT LOGS */}
      {activeAdminTab === 'audit' && (
        <Card className="p-6 sm:p-8 space-y-6">
          <h3 className="text-xl font-extrabold text-[#102A56]">Administrative Activity & Audit Logs</h3>
          <div className="space-y-3">
            {auditLogs.map(log => (
              <div key={log.id} className="border border-slate-200 bg-slate-50 p-4 rounded-2xl text-xs flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
                <div>
                  <span className="font-bold text-slate-900">{log.actorName}</span>
                  <span className="text-slate-500 ml-2">({log.actorRole})</span>
                  <div className="text-blue-600 font-semibold mt-0.5">Action: {log.action} — {log.target}</div>
                </div>
                <span className="text-slate-400 font-mono">{log.timestamp}</span>
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* SECTION 8: PLATFORM SETTINGS */}
      {activeAdminTab === 'settings' && (
        <Card className="p-6 sm:p-8 space-y-6">
          <h3 className="text-xl font-extrabold text-[#102A56]">Platform Global Settings</h3>
          {settingsSaved && <SuccessBanner title="Settings Updated" message="Platform configuration saved successfully." />}
          <div className="space-y-4 max-w-lg">
            <Input label="Platform Name" defaultValue="KLE Connect" />
            <Input label="Official Contact Email" defaultValue="admin@kleconnect.edu.in" />
            <div className="space-y-1">
              <label className="block text-xs font-bold text-slate-700">Maintenance Mode</label>
              <select className="w-full py-3 px-4 bg-slate-50 border border-slate-200 rounded-2xl text-sm font-medium">
                <option value="disabled">Disabled (Platform Online)</option>
                <option value="enabled">Enabled (Maintenance Notice)</option>
              </select>
            </div>
            <Button onClick={() => setSettingsSaved(true)} variant="accent">
              Save Platform Settings
            </Button>
          </div>
        </Card>
      )}
    </div>
  );
};
