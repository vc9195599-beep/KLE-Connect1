/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { UserProfile, KLEEvent, EventRegistration, PlacementDrive } from '../types';
import { Card } from './ui/Card';
import { Button } from './ui/Button';
import { Input } from './ui/Input';
import { Badge } from './ui/Badge';
import { SuccessBanner } from './ui/States';
import { Calendar, Plus, Edit, CheckCircle2, XCircle, Clock, Briefcase, Users, X } from 'lucide-react';

interface ProfessorDashboardProps {
  currentUser: UserProfile;
  users: Record<string, UserProfile>;
  events: KLEEvent[];
  placements: PlacementDrive[];
  onCreateEvent: (event: Omit<KLEEvent, 'id'>) => void;
  onCreatePlacementDrive: (drive: Omit<PlacementDrive, 'id'>) => void;
  onToggleUserStatus: (userId: string) => void;
  onUpdateStudentProfile: (userId: string, name: string, course: string, semester: number) => void;
}

export const ProfessorDashboard: React.FC<ProfessorDashboardProps> = ({
  currentUser,
  users,
  events,
  placements,
  onCreateEvent,
  onCreatePlacementDrive,
  onToggleUserStatus,
  onUpdateStudentProfile
}) => {
  const [activeTab, setActiveTab] = useState<'events' | 'placements' | 'students'>('events');
  const [addEventModal, setAddEventModal] = useState(false);
  const [addPlacementModal, setAddPlacementModal] = useState(false);

  // New Event Form State
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<'Technical' | 'Cultural' | 'Hackathons'>('Technical');
  const [description, setDescription] = useState('');
  const [posterUrl, setPosterUrl] = useState('https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&auto=format&fit=crop&q=80');
  const [organisingClub, setOrganisingClub] = useState('CSE Student Chapter');
  const [venue, setVenue] = useState('Main Auditorium');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [eligibilityScope, setEligibilityScope] = useState('All students');
  const [participationInstructions, setParticipationInstructions] = useState('Bring student ID');
  const [contactDetails, setContactDetails] = useState(currentUser.email);

  // New Placement Drive Form State
  const [companyName, setCompanyName] = useState('');
  const [jobRole, setJobRole] = useState('');
  const [jobDescription, setJobDescription] = useState('');
  const [location, setLocation] = useState('Bengaluru');
  const [compensation, setCompensation] = useState('6.0 LPA');
  const [batch, setBatch] = useState('2026 Batch');
  const [eligibilityCriteria, setEligibilityCriteria] = useState('CGPA >= 6.5');
  const [scheduleDate, setScheduleDate] = useState('');

  // Student Edit state
  const [editingStudent, setEditingStudent] = useState<UserProfile | null>(null);
  const [editName, setEditName] = useState('');
  const [editCourse, setEditCourse] = useState('');
  const [editSemester, setEditSemester] = useState(6);

  const studentList = Array.from(new Map(Object.values(users).map(u => [u.id, u])).values()).filter(u => u.role === 'student');

  const handleEventSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onCreateEvent({
      title,
      category,
      description,
      posterUrl,
      organisingClub,
      venue,
      date,
      time,
      eligibilityScope,
      participationInstructions,
      contactDetails,
      workflowStatus: 'Published',
      createdBy: currentUser.name
    });
    setAddEventModal(false);
    setTitle('');
    setDescription('');
    setDate('');
    setTime('');
  };

  const handlePlacementSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onCreatePlacementDrive({
      companyName,
      companyLogo: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=200&auto=format&fit=crop&q=80',
      companyOverview: 'Corporate placement drive.',
      jobRole,
      jobDescription,
      location,
      employmentType: 'Full-time',
      compensation,
      batch,
      eligibilityCriteria,
      hiringStages: ['Online Test', 'Interview'],
      scheduleDate,
      status: 'Published'
    });
    setAddPlacementModal(false);
    setCompanyName('');
    setJobRole('');
    setJobDescription('');
    setScheduleDate('');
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
      <div className="bg-gradient-to-r from-[#102A56] to-[#1b477c] rounded-3xl p-6 sm:p-8 text-white shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <div className="text-[#F97316] text-xs font-bold uppercase tracking-wider mb-2">Professor Dashboard</div>
          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight">{currentUser.name}</h1>
          <p className="text-blue-100 text-sm mt-1">Branch: {currentUser.branch} | Staff ID: {currentUser.staffId || 'STF-101'}</p>
        </div>
        <div className="flex items-center space-x-3">
          <Button onClick={() => setAddEventModal(true)} variant="accent" size="md">
            <Plus className="w-5 h-5 mr-1" />
            <span>Add Event</span>
          </Button>
          <Button onClick={() => setAddPlacementModal(true)} variant="secondary" size="md" className="bg-white/10 text-white hover:bg-white/20 border-white/20">
            <Briefcase className="w-5 h-5 mr-1" />
            <span>Add Placement</span>
          </Button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap items-center gap-2 border-b border-slate-200 pb-4">
        <button
          onClick={() => setActiveTab('events')}
          className={`px-5 py-3 rounded-2xl font-bold text-sm transition-all ${activeTab === 'events' ? 'bg-[#102A56] text-white shadow' : 'bg-white text-slate-600 border border-slate-200'}`}
        >
          Events ({events.length})
        </button>
        <button
          onClick={() => setActiveTab('placements')}
          className={`px-5 py-3 rounded-2xl font-bold text-sm transition-all ${activeTab === 'placements' ? 'bg-[#102A56] text-white shadow' : 'bg-white text-slate-600 border border-slate-200'}`}
        >
          Placements ({placements.length})
        </button>
        <button
          onClick={() => setActiveTab('students')}
          className={`px-5 py-3 rounded-2xl font-bold text-sm transition-all ${activeTab === 'students' ? 'bg-[#102A56] text-white shadow' : 'bg-white text-slate-600 border border-slate-200'}`}
        >
          Student Accounts ({studentList.length})
        </button>
      </div>

      {/* TAB 1: EVENTS */}
      {activeTab === 'events' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {events.map(event => (
            <Card key={event.id} className="p-0 overflow-hidden flex flex-col justify-between">
              <div className="relative h-48">
                <img src={event.posterUrl} alt={event.title} className="w-full h-full object-cover" />
                <div className="absolute top-4 left-4"><Badge variant="primary">{event.category}</Badge></div>
              </div>
              <div className="p-6">
                <h3 className="text-lg font-extrabold text-slate-900 mb-1">{event.title}</h3>
                <p className="text-xs text-slate-500 mb-3">{event.date} | {event.venue}</p>
                <p className="text-slate-600 text-xs line-clamp-2">{event.description}</p>
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* TAB 2: PLACEMENTS */}
      {activeTab === 'placements' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {placements.map(plc => (
            <Card key={plc.id} className="p-6 flex flex-col justify-between">
              <div>
                <Badge variant="primary">{plc.batch}</Badge>
                <h3 className="text-xl font-extrabold text-slate-900 mt-2">{plc.companyName}</h3>
                <p className="text-sm font-bold text-[#F97316] mb-3">{plc.jobRole}</p>
                <p className="text-slate-600 text-xs mb-4">{plc.jobDescription}</p>
              </div>
              <div className="bg-slate-50 p-3 rounded-2xl text-xs text-slate-600 flex justify-between">
                <span>Compensation: <b className="text-green-700">{plc.compensation}</b></span>
                <span>Date: {plc.scheduleDate}</span>
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* TAB 3: STUDENTS (Can update & deactivate, but CANNOT permanently delete) */}
      {activeTab === 'students' && (
        <Card className="p-6 sm:p-8 space-y-6">
          <div>
            <h3 className="text-xl font-extrabold text-[#102A56]">Permitted Student Account Management</h3>
            <p className="text-slate-600 text-sm">Professors can view, update, and deactivate student accounts (Permanent deletion is restricted to Principals).</p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-700 border-b border-slate-200 font-bold">
                <tr>
                  <th className="p-3">Student Name</th>
                  <th className="p-3">Register Number</th>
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
                    <td className="p-3 text-slate-600">{std.course} ({std.semester}th Sem)</td>
                    <td className="p-3">
                      <Badge variant={std.status === 'active' ? 'success' : 'danger'}>{std.status}</Badge>
                    </td>
                    <td className="p-3 text-right space-x-2">
                      <Button onClick={() => { setEditingStudent(std); setEditName(std.name); setEditCourse(std.course); setEditSemester(std.semester); }} variant="secondary" size="sm">
                        Edit
                      </Button>
                      <Button onClick={() => onToggleUserStatus(std.id)} variant="secondary" size="sm">
                        {std.status === 'active' ? 'Deactivate' : 'Activate'}
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}

      {/* ADD EVENT MODAL */}
      {addEventModal && (
        <div className="fixed inset-0 bg-slate-900/70 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <Card className="max-w-xl w-full p-6 sm:p-8 shadow-2xl">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-black text-[#102A56]">Add Event</h3>
              <button onClick={() => setAddEventModal(false)} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleEventSubmit} className="space-y-4 text-xs">
              <Input label="Title *" required value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Event Title" />
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="font-bold text-slate-700">Category *</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as any)}
                    className="w-full py-3 px-4 bg-slate-50 border border-slate-200 rounded-2xl text-sm font-medium"
                  >
                    <option value="Technical">Technical</option>
                    <option value="Cultural">Cultural</option>
                    <option value="Hackathons">Hackathons</option>
                  </select>
                </div>
                <Input label="Date *" type="date" required value={date} onChange={(e) => setDate(e.target.value)} />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <Input label="Time *" required value={time} onChange={(e) => setTime(e.target.value)} placeholder="10:00 AM" />
                <Input label="Venue *" required value={venue} onChange={(e) => setVenue(e.target.value)} placeholder="Auditorium" />
              </div>
              <div className="space-y-1">
                <label className="font-bold text-slate-700">Description *</label>
                <textarea rows={3} required value={description} onChange={(e) => setDescription(e.target.value)} className="w-full py-3 px-4 bg-slate-50 border border-slate-200 rounded-2xl text-sm font-medium" />
              </div>

              <div className="pt-4 flex justify-end space-x-3">
                <Button type="button" onClick={() => setAddEventModal(false)} variant="secondary" size="sm">Cancel</Button>
                <Button type="submit" variant="accent" size="sm">Publish Event</Button>
              </div>
            </form>
          </Card>
        </div>
      )}

      {/* ADD PLACEMENT MODAL */}
      {addPlacementModal && (
        <div className="fixed inset-0 bg-slate-900/70 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <Card className="max-w-xl w-full p-6 sm:p-8 shadow-2xl">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-black text-[#102A56]">Add Placement Drive</h3>
              <button onClick={() => setAddPlacementModal(false)} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handlePlacementSubmit} className="space-y-4 text-xs">
              <Input label="Company Name *" required value={companyName} onChange={(e) => setCompanyName(e.target.value)} placeholder="TCS" />
              <div className="grid grid-cols-2 gap-4">
                <Input label="Job Role *" required value={jobRole} onChange={(e) => setJobRole(e.target.value)} placeholder="Software Engineer" />
                <Input label="Compensation *" required value={compensation} onChange={(e) => setCompensation(e.target.value)} placeholder="7.5 LPA" />
              </div>
              <div className="space-y-1">
                <label className="font-bold text-slate-700">Job Description *</label>
                <textarea rows={3} required value={jobDescription} onChange={(e) => setJobDescription(e.target.value)} className="w-full py-3 px-4 bg-slate-50 border border-slate-200 rounded-2xl text-sm font-medium" />
              </div>
              <Input label="Schedule Date *" type="date" required value={scheduleDate} onChange={(e) => setScheduleDate(e.target.value)} />

              <div className="pt-4 flex justify-end space-x-3">
                <Button type="button" onClick={() => setAddPlacementModal(false)} variant="secondary" size="sm">Cancel</Button>
                <Button type="submit" variant="accent" size="sm">Publish Drive</Button>
              </div>
            </form>
          </Card>
        </div>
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
    </div>
  );
};
