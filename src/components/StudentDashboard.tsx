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
import { EmptyState, SuccessBanner, ErrorBanner } from './ui/States';
import { CinematicHero } from './CinematicHero';
import { EventCalendar } from './EventCalendar';
import { AIAnnouncementTicker } from './AIAnnouncementTicker';
import { 
  Calendar, Search, Filter, Award, Briefcase, Users, CheckCircle2, Clock, XCircle, 
  ChevronRight, MapPin, Building, Phone, Mail, FileText, ArrowLeft, AlertCircle, X, Check, Bell, Bot, Sparkles 
} from 'lucide-react';

interface StudentDashboardProps {
  currentUser: UserProfile;
  events: KLEEvent[];
  registrations: EventRegistration[];
  placements: PlacementDrive[];
  onRegisterEvent: (reg: Omit<EventRegistration, 'id' | 'registeredAt'>) => void;
  onCancelRegistration: (regId: string) => void;
  isGuest?: boolean;
  onRequireAuth?: () => void;
}

export const StudentDashboard: React.FC<StudentDashboardProps> = ({
  currentUser,
  events,
  registrations,
  placements,
  onRegisterEvent,
  onCancelRegistration,
  isGuest = false,
  onRequireAuth = () => {}
}) => {
  const [activeTab, setActiveTab] = useState<'events' | 'placements' | 'registrations' | 'calendar' | 'notifications' | 'aiEvent' | 'aiPlacement' | 'chatbot'>('events');
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<'All' | 'Technical' | 'Cultural' | 'Hackathons'>('All');
  const [eventDateFilter, setEventDateFilter] = useState('');
  const [selectedEvent, setSelectedEvent] = useState<KLEEvent | null>(null);

  const [registerModalOpen, setRegisterModalOpen] = useState(false);
  const [isTeamReg, setIsTeamReg] = useState(false);
  const [teamName, setTeamName] = useState('');
  const [teamLeader, setTeamLeader] = useState(currentUser.name);
  const [teamMembersInput, setTeamMembersInput] = useState('');
  const [regSuccessMessage, setRegSuccessMessage] = useState<string | null>(null);

  const [chatMessages, setChatMessages] = useState<Array<{ sender: 'user' | 'bot'; text: string }>>([
    { sender: 'bot', text: `Hello ${currentUser.name}! I am your KLE Campus Assistant. Ask me about upcoming technical hackathons, cultural fests, or eligible placement drives!` }
  ]);
  const [chatInput, setChatInput] = useState('');

  const [aiEventMessages, setAiEventMessages] = useState<Array<{ sender: 'user' | 'bot'; text: string }>>([
    { sender: 'bot', text: `Hello ${currentUser.name}! I am your dedicated AI Event Assistant. I can help you discover technical hackathons, cultural fests, team registrations, and venue schedules across KLE Society.` }
  ]);
  const [aiEventInput, setAiEventInput] = useState('');

  const [aiPlacementMessages, setAiPlacementMessages] = useState<Array<{ sender: 'user' | 'bot'; text: string }>>([
    { sender: 'bot', text: `Hello ${currentUser.name}! I am your dedicated AI Placement Assistant. I can help you verify your eligibility (Current Semester: ${currentUser.semester}), check active company drives like TCS Digital and Infosys Power Programmer, and review interview preparation guides.` }
  ]);
  const [aiPlacementInput, setAiPlacementInput] = useState('');

  const publishedEvents = events.filter(e => e.workflowStatus === 'Published');

  const filteredEvents = publishedEvents.filter(event => {
    let matchesCategory = true;
    if (categoryFilter === 'Hackathons') {
      matchesCategory = event.category === 'Hackathons' || event.title.toLowerCase().includes('hackathon');
    } else if (categoryFilter !== 'All') {
      matchesCategory = event.category === categoryFilter;
    }

    const matchesDate = !eventDateFilter || event.date === eventDateFilter;
    const matchesSearch = event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          event.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          event.organisingClub.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesDate && matchesSearch;
  });

  const myRegistrations = registrations.filter(r => r.studentId === currentUser.id);
  const isEligibleForPlacements = currentUser.semester === 5 || currentUser.semester === 6;

  const handleIndividualSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedEvent) return;

    onRegisterEvent({
      eventId: selectedEvent.id,
      eventTitle: selectedEvent.title,
      studentId: currentUser.id,
      studentName: currentUser.name,
      registerNumber: currentUser.registerNumber || '01FE22BCS000',
      phoneNumber: currentUser.phoneNumber,
      semester: currentUser.semester,
      status: 'Pending'
    });

    setRegSuccessMessage('Registration submitted successfully! Current status: Pending.');
    setTimeout(() => {
      setRegisterModalOpen(false);
      setRegSuccessMessage(null);
      setSelectedEvent(null);
    }, 2000);
  };

  const handleTeamSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedEvent) return;

    const members = teamMembersInput.split(',').map(m => m.trim()).filter(Boolean);

    onRegisterEvent({
      eventId: selectedEvent.id,
      eventTitle: selectedEvent.title,
      studentId: currentUser.id,
      studentName: currentUser.name,
      registerNumber: currentUser.registerNumber || '01FE22BCS000',
      phoneNumber: currentUser.phoneNumber,
      semester: currentUser.semester,
      isTeamRegistration: true,
      teamName: teamName || 'KLE Squad',
      teamLeader: teamLeader || currentUser.name,
      teamMembers: [currentUser.name, ...members],
      status: 'Pending'
    });

    setRegSuccessMessage('Team registration submitted successfully! Current status: Pending.');
    setTimeout(() => {
      setRegisterModalOpen(false);
      setIsTeamReg(false);
      setTeamName('');
      setTeamMembersInput('');
      setRegSuccessMessage(null);
      setSelectedEvent(null);
    }, 2000);
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;

    const userMsg = chatInput;
    setChatMessages(prev => [...prev, { sender: 'user', text: userMsg }]);
    setChatInput('');

    setTimeout(() => {
      let botReply = "I can help you with upcoming KLE events and placements. Check the Events tab for technical and cultural fests!";
      const lower = userMsg.toLowerCase();
      if (lower.includes('hackathon') || lower.includes('code')) {
        botReply = "The KLE National Hackathon 2026 is scheduled for April 15, 2026 at KLE Society Main Campus. Team size is 2-4 members.";
      } else if (lower.includes('placement') || lower.includes('tcs') || lower.includes('infosys')) {
        botReply = isEligibleForPlacements 
          ? "Placement drives for TCS Digital (7.5 LPA) and Infosys Power Programmer are currently active for 5th/6th semester students. Check the Placements tab."
          : "Placement drives are accessible exclusively to verified 5th and 6th semester students. Your current semester is " + currentUser.semester + ".";
      } else if (lower.includes('rhythm') || lower.includes('cultural')) {
        botReply = "KLE Apex Cultural Fest — Rhythm 2026 takes place on April 22, 2026 at KLE Society Open Air Theatre.";
      }

      setChatMessages(prev => [...prev, { sender: 'bot', text: botReply }]);
    }, 600);
  };

  const handleSendAiEvent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!aiEventInput.trim()) return;
    const msg = aiEventInput;
    setAiEventMessages(prev => [...prev, { sender: 'user', text: msg }]);
    setAiEventInput('');
    setTimeout(() => {
      let reply = "We have several exciting technical and cultural events coming up at KLE Society Main Campus. Check the Events tab to register!";
      const l = msg.toLowerCase();
      if (l.includes('hackathon') || l.includes('coding') || l.includes('robotics')) {
        reply = "KLE National Hackathon 2026 (Apr 15) and Robotics Arena (May 10) are open for registration. Teams of 2-4 can participate.";
      } else if (l.includes('cultural') || l.includes('dance') || l.includes('rhythm') || l.includes('literary')) {
        reply = "KLE Apex Cultural Fest — Rhythm 2026 (Apr 22) and Literary/Quiz Championship (May 18) are open to all students.";
      } else if (l.includes('team') || l.includes('register')) {
        reply = "You can register individually or as a team by clicking 'View Details & Register' on any event card.";
      }
      setAiEventMessages(prev => [...prev, { sender: 'bot', text: reply }]);
    }, 600);
  };

  const handleSendAiPlacement = (e: React.FormEvent) => {
    e.preventDefault();
    if (!aiPlacementInput.trim()) return;
    const msg = aiPlacementInput;
    setAiPlacementMessages(prev => [...prev, { sender: 'user', text: msg }]);
    setAiPlacementInput('');
    setTimeout(() => {
      let reply = "KLE Central Placement Cell connects you with top tier MNCs like TCS Digital (7.5 LPA) and Infosys Power Programmer (9.5 LPA).";
      const l = msg.toLowerCase();
      if (l.includes('eligib') || l.includes('sem')) {
        reply = isEligibleForPlacements 
          ? `Great news! You are currently in ${currentUser.semester}th semester, which qualifies you for active corporate drives.`
          : `Placement drives are open for 5th and 6th semester students. Your current semester is ${currentUser.semester}th.`;
      } else if (l.includes('tcs') || l.includes('infosys') || l.includes('company')) {
        reply = "TCS Digital and Infosys Power Programmer require a minimum CGPA of 7.0/7.5 and strong algorithmic problem solving skills.";
      } else if (l.includes('resume') || l.includes('cv')) {
        reply = "Make sure your resume highlights your project contributions, GitHub repository links, and data structures proficiency.";
      }
      setAiPlacementMessages(prev => [...prev, { sender: 'bot', text: reply }]);
    }, 600);
  };

  return (
    <div className="min-h-screen bg-[#F1F5F9] flex flex-col space-y-8 pb-16">
      {activeTab === 'events' && (
        <CinematicHero
          events={events}
          onSelectEvent={(evt) => setSelectedEvent(evt)}
          onExploreClick={() => {
            const el = document.getElementById('search-filter-section');
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          }}
        />
      )}

      <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8">
        {/* Indian Railways LED AI Announcement Ticker */}
        <AIAnnouncementTicker />

        <div className="bg-gradient-to-r from-[#102A56] to-[#1b477c] rounded-3xl p-6 sm:p-8 text-white shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6 mt-6">
          <div>
            <div className="flex items-center space-x-2 text-[#F97316] text-xs font-bold uppercase tracking-wider mb-2">
              <span>Student Dashboard</span>
              <span>•</span>
              <span>KLE Society</span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
              Welcome, {currentUser.name}
            </h1>
            <p className="text-blue-100 text-sm sm:text-base mt-1">
              Course: <span className="font-semibold">{currentUser.course}</span> | Semester: <span className="font-semibold">{currentUser.semester}th</span> | Register No: <span className="font-semibold">{currentUser.registerNumber}</span>
            </p>
          </div>

          <div className="bg-white/10 backdrop-blur-md border border-white/20 px-5 py-4 rounded-2xl flex items-center space-x-4">
            <div className="p-3 bg-[#F97316] rounded-xl text-white font-bold">
              <Award className="w-6 h-6" />
            </div>
            <div>
              <div className="text-xs text-blue-200">Active Registrations</div>
              <div className="text-2xl font-black">{myRegistrations.length} Events</div>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex flex-wrap items-center gap-2 border-b border-slate-200 pb-4 mt-8">
          <button
            onClick={() => setActiveTab('events')}
            className={`px-5 py-3 rounded-2xl font-bold text-sm transition-all flex items-center space-x-2 ${
              activeTab === 'events' ? 'bg-[#102A56] text-white shadow-lg' : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
            }`}
          >
            <Calendar className="w-4 h-4" />
            <span>Events</span>
          </button>

          <button
            onClick={() => setActiveTab('placements')}
            className={`px-5 py-3 rounded-2xl font-bold text-sm transition-all flex items-center space-x-2 ${
              activeTab === 'placements' ? 'bg-[#102A56] text-white shadow-lg' : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
            }`}
          >
            <Briefcase className="w-4 h-4" />
            <span>Placements</span>
            {!isEligibleForPlacements && (
              <span className="bg-orange-500 text-white text-[10px] px-2 py-0.5 rounded-full ml-1 font-extrabold">
                5th/6th Sem
              </span>
            )}
          </button>

          <button
            onClick={() => setActiveTab('registrations')}
            className={`px-5 py-3 rounded-2xl font-bold text-sm transition-all flex items-center space-x-2 ${
              activeTab === 'registrations' ? 'bg-[#102A56] text-white shadow-lg' : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
            }`}
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>My Registrations ({myRegistrations.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('calendar')}
            className={`px-5 py-3 rounded-2xl font-bold text-sm transition-all flex items-center space-x-2 ${
              activeTab === 'calendar' ? 'bg-[#102A56] text-white shadow-lg' : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
            }`}
          >
            <Clock className="w-4 h-4" />
            <span>Event Calendar</span>
          </button>

          <button
            onClick={() => setActiveTab('notifications')}
            className={`px-5 py-3 rounded-2xl font-bold text-sm transition-all flex items-center space-x-2 ${
              activeTab === 'notifications' ? 'bg-[#102A56] text-white shadow-lg' : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
            }`}
          >
            <Bell className="w-4 h-4" />
            <span>Notifications</span>
          </button>

          <button
            onClick={() => setActiveTab('chatbot')}
            className={`px-5 py-3 rounded-2xl font-bold text-sm transition-all flex items-center space-x-2 ${
              activeTab === 'chatbot' ? 'bg-[#102A56] text-white shadow-lg' : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
            }`}
          >
            <Bot className="w-4 h-4 text-[#F97316]" />
            <span>AI Chatbot</span>
          </button>

          <button
            onClick={() => setActiveTab('aiEvent')}
            className={`px-5 py-3 rounded-2xl font-bold text-sm transition-all flex items-center space-x-2 ${
              activeTab === 'aiEvent' ? 'bg-[#102A56] text-white shadow-lg' : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
            }`}
          >
            <Sparkles className="w-4 h-4 text-[#F97316]" />
            <span>AI Event Assistance</span>
          </button>

          <button
            onClick={() => setActiveTab('aiPlacement')}
            className={`px-5 py-3 rounded-2xl font-bold text-sm transition-all flex items-center space-x-2 ${
              activeTab === 'aiPlacement' ? 'bg-[#102A56] text-white shadow-lg' : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
            }`}
          >
            <Sparkles className="w-4 h-4 text-emerald-500" />
            <span>AI Placement Assistance</span>
          </button>
        </div>

        {/* TAB 1: EVENTS */}
        {activeTab === 'events' && (
          <div className="space-y-8 mt-6">
            <div id="search-filter-section" className="bg-white p-6 rounded-3xl shadow-md border border-slate-200 flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="relative w-full md:w-96">
                <Search className="absolute left-4 top-3.5 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search events, clubs, keywords..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#102A56]"
                />
              </div>

              <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
                {(['All', 'Technical', 'Cultural', 'Hackathons'] as const).map(cat => (
                  <button
                    key={cat}
                    onClick={() => setCategoryFilter(cat)}
                    className={`px-4 py-2.5 rounded-xl font-bold text-xs transition-colors ${
                      categoryFilter === cat ? 'bg-[#102A56] text-white shadow' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {filteredEvents.length === 0 ? (
              <EmptyState title="No Events Found" message="Try adjusting your search criteria or category filter." />
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredEvents.map(evt => (
                  <Card key={evt.id} className="overflow-hidden flex flex-col justify-between hover:shadow-xl transition-shadow rounded-3xl border border-slate-200 p-0">
                    <div>
                      <div className="relative h-48 overflow-hidden">
                        <img src={evt.posterUrl} alt={evt.title} className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-500" />
                        <div className="absolute top-3 left-3">
                          <Badge variant={evt.category === 'Technical' ? 'primary' : 'warning'}>{evt.category}</Badge>
                        </div>
                      </div>
                      <div className="p-6 space-y-3">
                        <div className="text-xs text-blue-600 font-bold flex items-center space-x-1">
                          <Building className="w-3.5 h-3.5" />
                          <span>{evt.organisingClub}</span>
                        </div>
                        <h3 className="text-xl font-black text-slate-900 line-clamp-1">{evt.title}</h3>
                        <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">{evt.description}</p>
                        
                        <div className="pt-2 space-y-1.5 text-xs text-slate-500 font-medium">
                          <div className="flex items-center space-x-2">
                            <Calendar className="w-3.5 h-3.5 text-[#F97316]" />
                            <span>{evt.date} • {evt.time}</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <MapPin className="w-3.5 h-3.5 text-[#F97316]" />
                            <span>{evt.venue}</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="p-6 pt-0">
                      <Button
                        onClick={() => setSelectedEvent(evt)}
                        variant="primary"
                        size="sm"
                        className="w-full rounded-2xl shadow-md"
                      >
                        <span>View Details & Register</span>
                        <ChevronRight className="w-4 h-4 ml-1" />
                      </Button>
                    </div>
                  </Card>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 2: PLACEMENTS */}
        {activeTab === 'placements' && (
          <div className="space-y-6 mt-6">
            {!isEligibleForPlacements ? (
              <Card className="p-8 text-center space-y-4 border border-orange-200 bg-orange-50/50 rounded-3xl">
                <div className="w-16 h-16 bg-orange-100 text-orange-600 rounded-full flex items-center justify-center mx-auto text-2xl font-bold">
                  🔒
                </div>
                <h3 className="text-2xl font-black text-slate-900">Placement Access Locked</h3>
                <p className="text-slate-600 text-sm max-w-md mx-auto">
                  Placement drives are exclusively available to verified 5th and 6th semester students. Your current semester is recorded as <b className="text-[#102A56]">{currentUser.semester}th</b>.
                </p>
              </Card>
            ) : (
              <div className="space-y-6">
                <div className="bg-emerald-50 border border-emerald-200 p-4 rounded-2xl flex items-center space-x-3 text-emerald-800 text-xs font-bold">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0" />
                  <span>Placements Unlocked: You are currently enrolled in {currentUser.semester}th semester. You are eligible to apply for upcoming corporate placement drives.</span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {placements.map(plc => (
                    <Card key={plc.id} className="p-6 sm:p-8 space-y-6 rounded-3xl border border-slate-200 shadow-md">
                      <div className="flex items-start justify-between">
                        <div className="flex items-center space-x-4">
                          <img src={plc.companyLogo} alt={plc.companyName} className="w-14 h-14 rounded-2xl object-cover border border-slate-200 shadow-sm" />
                          <div>
                            <h3 className="text-xl font-black text-slate-900">{plc.companyName}</h3>
                            <p className="text-xs text-slate-500">{plc.location} • {plc.employmentType}</p>
                          </div>
                        </div>
                        <Badge variant="primary">{plc.compensation}</Badge>
                      </div>

                      <p className="text-xs text-slate-600 leading-relaxed">{plc.companyOverview}</p>

                      <div className="bg-slate-50 p-4 rounded-2xl space-y-2 text-xs">
                        <div><b>Role:</b> {plc.jobRole}</div>
                        <div><b>Description:</b> {plc.jobDescription}</div>
                        <div><b>Eligibility:</b> {plc.eligibilityCriteria}</div>
                        <div><b>Schedule Date:</b> {plc.scheduleDate}</div>
                      </div>

                      <div className="flex items-center justify-between pt-2">
                        <span className="text-xs text-emerald-600 font-bold flex items-center">
                          <CheckCircle2 className="w-4 h-4 mr-1" /> Eligible
                        </span>
                        <Button
                          onClick={() => {
                            if (isGuest || !currentUser) {
                              onRequireAuth();
                              return;
                            }
                            alert(`Application initiated for ${plc.companyName} (${plc.jobRole}). Your resume and register number (${currentUser.registerNumber}) have been securely forwarded to the KLE Placement Cell.`);
                          }}
                          variant="accent"
                          size="sm"
                          className="rounded-2xl shadow-md"
                        >
                          Apply Now
                        </Button>
                      </div>
                    </Card>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* TAB 3: REGISTRATIONS */}
        {activeTab === 'registrations' && (
          <div className="space-y-6 mt-6">
            <h2 className="text-xl font-extrabold text-[#102A56]">My Event Registrations</h2>
            {myRegistrations.length === 0 ? (
              <EmptyState title="No Registrations Yet" message="Explore upcoming events and register to participate." />
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {myRegistrations.map(reg => (
                  <Card key={reg.id} className="p-6 rounded-3xl border border-slate-200 shadow-md flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <Badge variant={
                          reg.status === 'Selected' ? 'success' :
                          reg.status === 'Cancelled' ? 'danger' : 'warning'
                        }>
                          {reg.status}
                        </Badge>
                        <span className="text-xs text-slate-400">{reg.registeredAt}</span>
                      </div>

                      <h3 className="text-lg font-extrabold text-slate-900 mb-1">{reg.eventTitle}</h3>

                      <div className="bg-slate-50 p-4 rounded-2xl space-y-2 text-xs text-slate-600 mb-6">
                        <div><b>Register No:</b> {reg.registerNumber}</div>
                        <div><b>Phone:</b> {reg.phoneNumber}</div>
                        {reg.isTeamRegistration && (
                          <div>
                            <b>Team:</b> {reg.teamName} (Leader: {reg.teamLeader})
                            <div className="mt-1 text-slate-500">Members: {reg.teamMembers?.join(', ')}</div>
                          </div>
                        )}
                      </div>
                    </div>

                    {reg.status === 'Pending' && (
                      <Button
                        onClick={() => onCancelRegistration(reg.id)}
                        variant="danger"
                        size="sm"
                        className="w-full rounded-2xl"
                      >
                        <XCircle className="w-4 h-4 mr-1.5" />
                        <span>Cancel Registration</span>
                      </Button>
                    )}
                  </Card>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 4: EVENT CALENDAR */}
        {activeTab === 'calendar' && (
          <div className="mt-6">
            <EventCalendar
              events={events}
              onSelectEvent={(event) => setSelectedEvent(event)}
            />
          </div>
        )}

        {/* TAB 5: NOTIFICATIONS */}
        {activeTab === 'notifications' && (
          <Card className="p-8 space-y-6 mt-6 shadow-lg">
            <div className="flex items-center space-x-3 mb-2">
              <div className="p-3 bg-blue-100 text-[#102A56] rounded-2xl">
                <Bell className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-xl font-extrabold text-[#102A56]">Campus Announcements & Notifications</h2>
                <p className="text-slate-600 text-sm">Important updates from KLE central placement cell and event organisers.</p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="border border-blue-200 bg-blue-50/60 p-5 rounded-2xl space-y-1">
                <div className="flex items-center justify-between text-xs text-blue-800 font-bold">
                  <span>KLE Central Placement Cell</span>
                  <span>Today, 10:30 AM</span>
                </div>
                <h4 className="font-extrabold text-slate-900 text-base">TCS Digital Pre-Placement Talk Announced</h4>
                <p className="text-xs text-slate-600">All registered 6th-semester students must attend the briefing session in the main auditorium.</p>
              </div>
            </div>
          </Card>
        )}

        {/* TAB 6: AI CHATBOT */}
        {activeTab === 'chatbot' && (
          <Card className="p-6 sm:p-8 space-y-6 mt-6 shadow-lg">
            <div className="flex items-center space-x-3 pb-4 border-b border-slate-100">
              <div className="p-3 bg-orange-100 text-[#F97316] rounded-2xl">
                <Bot className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-xl font-extrabold text-[#102A56]">KLE Campus Assistant (AI Powered)</h2>
                <p className="text-slate-600 text-sm">Ask questions regarding events, schedules, deadlines, and placement eligibility.</p>
              </div>
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 h-96 overflow-y-auto space-y-4">
              {chatMessages.map((msg, idx) => (
                <div key={idx} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-md p-4 rounded-2xl text-xs sm:text-sm ${
                    msg.sender === 'user'
                      ? 'bg-[#102A56] text-white rounded-br-none shadow'
                      : 'bg-white text-slate-800 border border-slate-200 rounded-bl-none shadow-xs'
                  }`}>
                    {msg.text}
                  </div>
                </div>
              ))}
            </div>

            <form onSubmit={handleSendMessage} className="flex space-x-3">
              <Input
                placeholder="Ask about hackathons, cultural fests, or placement drives..."
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
              />
              <Button type="submit" variant="accent" className="rounded-2xl">
                Send
              </Button>
            </form>
          </Card>
        )}

        {/* AI EVENT ASSISTANCE */}
        {activeTab === 'aiEvent' && (
          <Card className="p-6 sm:p-8 space-y-6 mt-6 shadow-lg">
            <div className="flex items-center space-x-3 pb-4 border-b border-slate-100">
              <div className="p-3 bg-orange-100 text-[#F97316] rounded-2xl">
                <Sparkles className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-xl font-extrabold text-[#102A56]">AI Event Assistance (KLE Smart Advisor)</h2>
                <p className="text-slate-600 text-sm">Get intelligent recommendations for hackathons, technical workshops, cultural fests, and team registrations.</p>
              </div>
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 h-96 overflow-y-auto space-y-4">
              {aiEventMessages.map((msg, idx) => (
                <div key={idx} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-md p-4 rounded-2xl text-xs sm:text-sm ${
                    msg.sender === 'user'
                      ? 'bg-[#102A56] text-white rounded-br-none shadow'
                      : 'bg-white text-slate-800 border border-slate-200 rounded-bl-none shadow-xs'
                  }`}>
                    {msg.text}
                  </div>
                </div>
              ))}
            </div>

            <form onSubmit={handleSendAiEvent} className="flex space-x-3">
              <Input
                placeholder="Ask about upcoming hackathons, cultural events, or team formation..."
                value={aiEventInput}
                onChange={(e) => setAiEventInput(e.target.value)}
              />
              <Button type="submit" variant="accent" className="rounded-2xl">
                Send AI Query
              </Button>
            </form>
          </Card>
        )}

        {/* AI PLACEMENT ASSISTANCE */}
        {activeTab === 'aiPlacement' && (
          <Card className="p-6 sm:p-8 space-y-6 mt-6 shadow-lg">
            <div className="flex items-center space-x-3 pb-4 border-b border-slate-100">
              <div className="p-3 bg-emerald-100 text-emerald-600 rounded-2xl">
                <Sparkles className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-xl font-extrabold text-[#102A56]">AI Placement Assistance (Career Intelligence)</h2>
                <p className="text-slate-600 text-sm">Verify placement eligibility, analyze company profiles (TCS, Infosys), and review resume preparation strategies.</p>
              </div>
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 h-96 overflow-y-auto space-y-4">
              {aiPlacementMessages.map((msg, idx) => (
                <div key={idx} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-md p-4 rounded-2xl text-xs sm:text-sm ${
                    msg.sender === 'user'
                      ? 'bg-[#102A56] text-white rounded-br-none shadow'
                      : 'bg-white text-slate-800 border border-slate-200 rounded-bl-none shadow-xs'
                  }`}>
                    {msg.text}
                  </div>
                </div>
              ))}
            </div>

            <form onSubmit={handleSendAiPlacement} className="flex space-x-3">
              <Input
                placeholder="Ask about placement eligibility, TCS/Infosys criteria, or resume tips..."
                value={aiPlacementInput}
                onChange={(e) => setAiPlacementInput(e.target.value)}
              />
              <Button type="submit" variant="accent" className="rounded-2xl">
                Send AI Query
              </Button>
            </form>
          </Card>
        )}
      </div>

      {/* EVENT DETAILS MODAL */}
      {selectedEvent && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <Card className="max-w-2xl w-full max-h-[90vh] overflow-y-auto p-0 shadow-2xl rounded-3xl">
            <div className="relative h-64">
              <img src={selectedEvent.posterUrl} alt={selectedEvent.title} className="w-full h-full object-cover" />
              <button
                onClick={() => setSelectedEvent(null)}
                className="absolute top-4 right-4 bg-slate-900/70 hover:bg-slate-900 text-white p-2 rounded-full transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="absolute bottom-4 left-4">
                <Badge variant="primary">{selectedEvent.category} Event</Badge>
              </div>
            </div>

            <div className="p-6 sm:p-8 space-y-6">
              <div>
                <div className="text-xs text-blue-600 font-bold mb-1 flex items-center space-x-1">
                  <Building className="w-3.5 h-3.5" />
                  <span>Organising Club: {selectedEvent.organisingClub}</span>
                </div>
                <h2 className="text-2xl font-black text-slate-900">{selectedEvent.title}</h2>
                <p className="text-slate-600 text-sm mt-2 leading-relaxed">{selectedEvent.description}</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-slate-50 p-4 rounded-2xl text-xs">
                <div>
                  <span className="font-bold text-slate-900 block mb-1">Date & Time</span>
                  <div className="text-slate-600 font-medium flex items-center space-x-2">
                    <Calendar className="w-4 h-4 text-[#F97316]" />
                    <span>{selectedEvent.date} • {selectedEvent.time}</span>
                  </div>
                </div>

                <div>
                  <span className="font-bold text-slate-900 block mb-1">Venue</span>
                  <div className="text-slate-600 font-medium flex items-center space-x-2">
                    <MapPin className="w-4 h-4 text-[#F97316]" />
                    <span>{selectedEvent.venue}</span>
                  </div>
                </div>

                <div>
                  <span className="font-bold text-slate-900 block mb-1">Eligibility</span>
                  <div className="text-slate-600 font-medium flex items-center space-x-2">
                    <Users className="w-4 h-4 text-[#F97316]" />
                    <span>{selectedEvent.eligibilityScope}</span>
                  </div>
                </div>

                <div>
                  <span className="font-bold text-slate-900 block mb-1">Contact Details</span>
                  <div className="text-slate-600 font-medium flex items-center space-x-2">
                    <Mail className="w-4 h-4 text-slate-400" />
                    <span>{selectedEvent.contactDetails}</span>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-end space-x-3">
                <Button onClick={() => setSelectedEvent(null)} variant="secondary" size="sm" className="rounded-2xl">
                  Close
                </Button>
                <Button onClick={() => {
                  if (isGuest || !currentUser || currentUser.role !== 'student') {
                    onRequireAuth();
                    return;
                  }
                  setRegisterModalOpen(true);
                }} variant="accent" size="sm" className="rounded-2xl shadow-md">
                  Register for Event
                </Button>
              </div>
            </div>
          </Card>
        </div>
      )}

      {/* REGISTRATION MODAL */}
      {registerModalOpen && selectedEvent && (
        <div className="fixed inset-0 bg-slate-900/70 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <Card className="max-w-lg w-full p-6 sm:p-8 shadow-2xl rounded-3xl">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-black text-[#102A56]">Event Registration</h3>
              <button onClick={() => setRegisterModalOpen(false)} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            {regSuccessMessage ? (
              <SuccessBanner title="Registration Successful!" message={regSuccessMessage} />
            ) : (
              <div className="space-y-6">
                <div className="flex items-center space-x-3 bg-slate-50 p-3 rounded-2xl">
                  <div className="flex border border-slate-200 rounded-xl overflow-hidden p-1 bg-white">
                    <button
                      onClick={() => setIsTeamReg(false)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${!isTeamReg ? 'bg-[#102A56] text-white' : 'text-slate-600'}`}
                    >
                      Individual
                    </button>
                    <button
                      onClick={() => setIsTeamReg(true)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${isTeamReg ? 'bg-[#102A56] text-white' : 'text-slate-600'}`}
                    >
                      Team
                    </button>
                  </div>
                  <span className="text-xs text-slate-500 font-medium">
                    {isTeamReg ? 'Team participation mode' : 'Individual participation mode'}
                  </span>
                </div>

                {!isTeamReg ? (
                  <form onSubmit={handleIndividualSubmit} className="space-y-4">
                    <Input label="Student Name" disabled value={currentUser.name} />
                    <Input label="Register Number" disabled value={currentUser.registerNumber} />
                    <Input label="Phone Number" disabled value={currentUser.phoneNumber} />
                    <div className="pt-2 flex items-center justify-end space-x-3">
                      <Button type="button" onClick={() => setRegisterModalOpen(false)} variant="secondary" size="sm" className="rounded-2xl">Cancel</Button>
                      <Button type="submit" variant="accent" size="sm" className="rounded-2xl shadow-md">Confirm Registration</Button>
                    </div>
                  </form>
                ) : (
                  <form onSubmit={handleTeamSubmit} className="space-y-4">
                    <Input label="Team Name *" required value={teamName} onChange={(e) => setTeamName(e.target.value)} placeholder="e.g. Code Warriors" />
                    <Input label="Team Leader *" required disabled value={currentUser.name} />
                    <div className="space-y-1">
                      <label className="block text-xs font-bold text-slate-700">Team Members (Comma separated names)</label>
                      <input
                        type="text"
                        required
                        value={teamMembersInput}
                        onChange={(e) => setTeamMembersInput(e.target.value)}
                        placeholder="Member 2, Member 3"
                        className="w-full py-3 px-4 bg-slate-50 border border-slate-200 rounded-2xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#102A56]"
                      />
                    </div>
                    <div className="pt-2 flex items-center justify-end space-x-3">
                      <Button type="button" onClick={() => setRegisterModalOpen(false)} variant="secondary" size="sm" className="rounded-2xl">Cancel</Button>
                      <Button type="submit" variant="accent" size="sm" className="rounded-2xl shadow-md">Submit Team Registration</Button>
                    </div>
                  </form>
                )}
              </div>
            )}
          </Card>
        </div>
      )}
    </div>
  );
};
