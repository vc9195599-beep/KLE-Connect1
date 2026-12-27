/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { UserProfile, InvitationCode, KLEEvent, PlacementDrive } from '../types';
import { Card } from './ui/Card';
import { Button } from './ui/Button';
import { Badge } from './ui/Badge';
import { Input } from './ui/Input';
import { SuccessBanner } from './ui/States';
import { ShieldCheck, UserCheck, KeyRound, Users, Trash2, Edit, Plus, CheckCircle2, XCircle, AlertCircle, X } from 'lucide-react';

interface PrincipalDashboardProps {
  currentUser: UserProfile;
  users: Record<string, UserProfile>;
  invitations: InvitationCode[];
  events: KLEEvent[];
  placements: PlacementDrive[];
  onGenerateInvitation: () => void;
  onToggleUserStatus: (userId: string) => void;
  onDeleteStudentAccount: (userId: string) => void;
  onUpdateStudentProfile: (userId: string, name: string, course: string, semester: number) => void;
  onUpdateEventWorkflowStatus: (eventId: string, status: 'Published' | 'Draft') => void;
}

export const PrincipalDashboard: React.FC<PrincipalDashboardProps> = ({
  currentUser,
  users,
  invitations,
  events,
  placements,
  onGenerateInvitation,
  onToggleUserStatus,
  onDeleteStudentAccount,
  onUpdateStudentProfile,
  onUpdateEventWorkflowStatus
}) => {
  const [activeTab, setActiveTab] = useState<'invitations' | 'professors' | 'students' | 'events'>('invitations');
  
  // Student Edit Modal state
  const [editingStudent, setEditingStudent] = useState<UserProfile | null>(null);
  const [editName, setEditName] = useState('');
  const [editCourse, setEditCourse] = useState('');
  const [editSemester, setEditSemester] = useState(6);

  // Student Delete Confirmation state
  const [deletingStudentId, setDeletingStudentId] = useState<string | null>(null);

  const uniqueUsers = Array.from(new Map(Object.values(users).map(u => [u.id, u])).values());
  const studentList = uniqueUsers.filter(u => u.role === 'student');
  const professorList = uniqueUsers.filter(u => u.role === 'professor');

  const handleOpenEditStudent = (std: UserProfile) => {
    setEditingStudent(std);
    setEditName(std.name);
    setEditCourse(std.course);
    setEditSemester(std.semester);
  };

  const handleSaveStudentEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingStudent) return;
    onUpdateStudentProfile(editingStudent.id, editName, editCourse, Number(editSemester));
    setEditingStudent(null);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Banner */}
      <div className="bg-gradient-to-r from-[#102A56] to-[#1e4687] rounded-3xl p-6 sm:p-8 text-white shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <div className="text-[#F97316] text-xs font-bold uppercase tracking-wider mb-2">Principal Dashboard • College Authority</div>
          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight">{currentUser.name}</h1>
          <p className="text-blue-100 text-sm mt-1">KLE Connect | Professor Invitation Management & Student Accounts</p>
        </div>
        <div className="bg-white/10 backdrop-blur-md border border-white/20 px-5 py-4 rounded-2xl flex items-center space-x-4">
          <div className="p-3 bg-[#F97316] rounded-xl text-white">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <div className="text-xs text-blue-200">Active Professor Codes</div>
            <div className="text-2xl font-black">{invitations.filter(i => i.status === 'Unused').length} Unused</div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap items-center gap-2 border-b border-slate-200 pb-4">
        <button
          onClick={() => setActiveTab('invitations')}
          className={`px-5 py-3 rounded-2xl font-bold text-sm transition-all ${activeTab === 'invitations' ? 'bg-[#102A56] text-white shadow' : 'bg-white text-slate-600 border border-slate-200'}`}
        >
          Professor Invitations ({invitations.length})
        </button>
        <button
          onClick={() => setActiveTab('professors')}
          className={`px-5 py-3 rounded-2xl font-bold text-sm transition-all ${activeTab === 'professors' ? 'bg-[#102A56] text-white shadow' : 'bg-white text-slate-600 border border-slate-200'}`}
        >
          Professor Accounts ({professorList.length})
        </button>
        <button
          onClick={() => setActiveTab('students')}
          className={`px-5 py-3 rounded-2xl font-bold text-sm transition-all ${activeTab === 'students' ? 'bg-[#102A56] text-white shadow' : 'bg-white text-slate-600 border border-slate-200'}`}
        >
          Student Accounts ({studentList.length})
        </button>
        <button
          onClick={() => setActiveTab('events')}
          className={`px-5 py-3 rounded-2xl font-bold text-sm transition-all ${activeTab === 'events' ? 'bg-[#102A56] text-white shadow' : 'bg-white text-slate-600 border border-slate-200'}`}
        >
          Event Approvals ({events.length})
        </button>
      </div>

      {/* TAB 1: PROFESSOR INVITATIONS */}
      {activeTab === 'invitations' && (
        <Card className="p-6 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h3 className="text-xl font-extrabold text-[#102A56]">Professor Invitation Codes</h3>
              <p className="text-slate-600 text-sm">Generate single-use invitation codes for authorised professors.</p>
            </div>
            <Button onClick={onGenerateInvitation} variant="accent" size="sm">
              <Plus className="w-4 h-4 mr-1.5" />
              <span>Generate New Invitation Code</span>
            </Button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-700 border-b border-slate-200 font-bold">
                <tr>
                  <th className="p-3">Invitation Code</th>
                  <th className="p-3">Generated By</th>
                  <th className="p-3">Status</th>
                  <th className="p-3">Redeemed By</th>
                  <th className="p-3">Expires At</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {invitations.map(inv => (
                  <tr key={inv.id} className="hover:bg-slate-50/50">
                    <td className="p-3 font-mono font-bold text-[#102A56]">{inv.code}</td>
                    <td className="p-3 text-slate-600">{inv.generatedBy}</td>
                    <td className="p-3">
                      <Badge variant={inv.status === 'Unused' ? 'success' : inv.status === 'Redeemed' ? 'primary' : 'neutral'}>
                        {inv.status}
                      </Badge>
                    </td>
                    <td className="p-3 text-slate-600">{inv.redeemedBy || '—'}</td>
                    <td className="p-3 text-slate-500">{inv.expiresAt}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}

      {/* TAB 2: PROFESSOR ACCOUNTS */}
      {activeTab === 'professors' && (
        <Card className="p-6 sm:p-8 space-y-6">
          <h3 className="text-xl font-extrabold text-[#102A56]">Authorised Professor Accounts</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-700 border-b border-slate-200 font-bold">
                <tr>
                  <th className="p-3">Name</th>
                  <th className="p-3">Email</th>
                  <th className="p-3">Branch</th>
                  <th className="p-3">Staff ID</th>
                  <th className="p-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {professorList.map(prof => (
                  <tr key={prof.id}>
                    <td className="p-3 font-bold text-slate-900">{prof.name}</td>
                    <td className="p-3 text-slate-600">{prof.email}</td>
                    <td className="p-3 text-slate-600">{prof.branch}</td>
                    <td className="p-3 text-slate-600">{prof.staffId || 'STF-101'}</td>
                    <td className="p-3"><Badge variant="success">Active</Badge></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}

      {/* TAB 3: STUDENT ACCOUNTS */}
      {activeTab === 'students' && (
        <Card className="p-6 sm:p-8 space-y-6">
          <div>
            <h3 className="text-xl font-extrabold text-[#102A56]">Student Account Management</h3>
            <p className="text-slate-600 text-sm">View, update, deactivate, or permanently delete student accounts (Principal exclusive delete permission).</p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-700 border-b border-slate-200 font-bold">
                <tr>
                  <th className="p-3">Student Name</th>
                  <th className="p-3">Register Number</th>
                  <th className="p-3">Email</th>
                  <th className="p-3">Course / Semester</th>
                  <th className="p-3">Status</th>
                  <th className="p-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {studentList.map(std => (
                  <tr key={std.id} className="hover:bg-slate-50/50">
                    <td className="p-3 font-bold text-slate-900">{std.name}</td>
                    <td className="p-3 font-mono text-slate-600">{std.registerNumber}</td>
                    <td className="p-3 text-slate-600">{std.email}</td>
                    <td className="p-3 text-slate-600">{std.course} ({std.semester}th Sem)</td>
                    <td className="p-3">
                      <Badge variant={std.status === 'active' ? 'success' : 'danger'}>{std.status}</Badge>
                    </td>
                    <td className="p-3 text-right space-x-2">
                      <Button onClick={() => handleOpenEditStudent(std)} variant="secondary" size="sm">
                        Edit
                      </Button>
                      <Button onClick={() => onToggleUserStatus(std.id)} variant="secondary" size="sm">
                        {std.status === 'active' ? 'Deactivate' : 'Activate'}
                      </Button>
                      <Button onClick={() => setDeletingStudentId(std.id)} variant="danger" size="sm">
                        Delete
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}

      {/* TAB 4: EVENT APPROVALS */}
      {activeTab === 'events' && (
        <Card className="p-6 sm:p-8 space-y-6">
          <h3 className="text-xl font-extrabold text-[#102A56]">Event Publication Approvals</h3>
          <div className="space-y-4">
            {events.map(evt => (
              <div key={evt.id} className="border border-slate-200 rounded-2xl p-4 flex items-center justify-between bg-slate-50/50 text-xs">
                <div>
                  <span className="font-bold text-slate-900 text-sm">{evt.title}</span>
                  <div className="text-slate-500">Organising Club: {evt.organisingClub} • Date: {evt.date}</div>
                </div>
                <div className="flex items-center space-x-2">
                  <Badge variant={evt.workflowStatus === 'Published' ? 'success' : 'warning'}>{evt.workflowStatus}</Badge>
                  <Button
                    onClick={() => onUpdateEventWorkflowStatus(evt.id, evt.workflowStatus === 'Published' ? 'Draft' : 'Published')}
                    variant="secondary"
                    size="sm"
                  >
                    {evt.workflowStatus === 'Published' ? 'Unpublish' : 'Publish'}
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* EDIT STUDENT MODAL */}
      {editingStudent && (
        <div className="fixed inset-0 bg-slate-900/70 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <Card className="max-w-md w-full p-6 sm:p-8 shadow-2xl">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-black text-[#102A56]">Update Student Account</h3>
              <button onClick={() => setEditingStudent(null)} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveStudentEdit} className="space-y-4 text-xs">
              <Input label="Full Name *" required value={editName} onChange={(e) => setEditName(e.target.value)} />
              <Input label="Course / Branch *" required value={editCourse} onChange={(e) => setEditCourse(e.target.value)} />
              <Input label="Semester *" type="number" required value={editSemester} onChange={(e) => setEditSemester(Number(e.target.value))} />

              <div className="pt-4 flex justify-end space-x-3">
                <Button type="button" onClick={() => setEditingStudent(null)} variant="secondary" size="sm">Cancel</Button>
                <Button type="submit" variant="accent" size="sm">Save Changes</Button>
              </div>
            </form>
          </Card>
        </div>
      )}

      {/* PERMANENT DELETE CONFIRMATION MODAL */}
      {deletingStudentId && (
        <div className="fixed inset-0 bg-slate-900/70 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <Card className="max-w-md w-full p-6 sm:p-8 shadow-2xl space-y-4 text-center">
            <div className="w-12 h-12 bg-red-100 text-red-600 rounded-full flex items-center justify-center mx-auto">
              <Trash2 className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-black text-slate-900">Confirm Permanent Deletion</h3>
            <p className="text-slate-600 text-xs">
              Permanent deletion is restricted to the Principal role. This action will permanently remove the student account from the prototype records.
            </p>
            <div className="flex items-center justify-center space-x-3 pt-2">
              <Button onClick={() => setDeletingStudentId(null)} variant="secondary" size="sm">Cancel</Button>
              <Button onClick={() => { onDeleteStudentAccount(deletingStudentId); setDeletingStudentId(null); }} variant="danger" size="sm">
                Yes, Permanently Delete
              </Button>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
};
