/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { UserProfile, InvitationCode, KLEEvent, EventRegistration, PlacementDrive, AuditLog, ErrorLog, ProfessorRequest } from './types';
import { INITIAL_USERS, INITIAL_INVITATIONS, INITIAL_EVENTS, INITIAL_REGISTRATIONS, INITIAL_PLACEMENTS, INITIAL_AUDIT_LOGS, INITIAL_ERROR_LOGS, INITIAL_PROFESSOR_REQUESTS } from './mockData';
import { Navbar } from './components/Navbar';
import { IntroductionCarousel } from './components/IntroductionCarousel';
import { AuthGateway } from './components/AuthGateway';
import { StudentDashboard } from './components/StudentDashboard';
import { ProfessorDashboard } from './components/ProfessorDashboard';
import { PrincipalDashboard } from './components/PrincipalDashboard';
import { MainAdminDashboard } from './components/MainAdminDashboard';
import { EventCalendar } from './components/EventCalendar';
import { AboutPage } from './components/AboutPage';
import { ContactPage } from './components/ContactPage';
import { Footer } from './components/Footer';
import { CustomCursor } from './components/CustomCursor';
import { RecentPlacementSpotlight } from './components/RecentPlacementSpotlight';

export default function App() {
  const [appStage, setAppStage] = useState<'home' | 'auth' | 'main'>('home');
  const [currentActivePage, setCurrentActivePage] = useState<'dashboard' | 'about' | 'contact'>('dashboard');
  const [currentUser, setCurrentUser] = useState<UserProfile>(INITIAL_USERS.studentEligible);

  const [users, setUsers] = useState<Record<string, UserProfile>>(INITIAL_USERS);
  const [invitations, setInvitations] = useState<InvitationCode[]>(INITIAL_INVITATIONS);
  const [events, setEvents] = useState<KLEEvent[]>(INITIAL_EVENTS);
  const [registrations, setRegistrations] = useState<EventRegistration[]>(INITIAL_REGISTRATIONS);
  const [placements, setPlacements] = useState<PlacementDrive[]>(INITIAL_PLACEMENTS);
  const [auditLogs, setAuditLogs] = useState<AuditLog[]>(INITIAL_AUDIT_LOGS);
  const [errorLogs, setErrorLogs] = useState<ErrorLog[]>(INITIAL_ERROR_LOGS);
  const [professorRequests, setProfessorRequests] = useState<ProfessorRequest[]>(INITIAL_PROFESSOR_REQUESTS);

  const handleSwitchUser = (userKey: string) => {
    if (users[userKey]) {
      setCurrentUser(users[userKey]);
    } else if (INITIAL_USERS[userKey]) {
      setCurrentUser(INITIAL_USERS[userKey]);
    }
    setAppStage('main');
    setCurrentActivePage('dashboard');
  };

  const handleLoginSuccess = (user: UserProfile) => {
    setCurrentUser(user);
    setUsers(prev => ({ ...prev, [user.id]: user }));
    setAppStage('main');
    setCurrentActivePage('dashboard');

    const log: AuditLog = {
      id: `aud-${Date.now()}`,
      actorName: user.name,
      actorRole: user.role,
      action: 'User Sign In',
      target: user.email,
      timestamp: new Date().toLocaleString()
    };
    setAuditLogs(prev => [log, ...prev]);
  };

  const handleRegisterStudent = (newStudent: UserProfile): boolean => {
    const existing = Object.values(users).find(u => u.registerNumber.toLowerCase() === newStudent.registerNumber.toLowerCase());
    if (existing) {
      return false;
    }
    setUsers(prev => ({ ...prev, [newStudent.id]: newStudent }));
    const log: AuditLog = {
      id: `aud-${Date.now()}`,
      actorName: newStudent.name,
      actorRole: 'student',
      action: 'Direct Student Account Created',
      target: newStudent.registerNumber,
      timestamp: new Date().toLocaleString()
    };
    setAuditLogs(prev => [log, ...prev]);
    return true;
  };

  const handleRedeemInvitation = (code: string, name: string, email: string): boolean => {
    const invite = invitations.find(i => i.code === code && i.status === 'Unused');
    if (!invite) {
      return false;
    }

    setInvitations(prev => prev.map(i => i.id === invite.id ? { ...i, status: 'Redeemed', issuedToEmail: email, redeemedBy: name } : i));

    const log: AuditLog = {
      id: `aud-${Date.now()}`,
      actorName: name,
      actorRole: 'professor',
      action: 'Redeemed Professor Invitation Code',
      target: code,
      timestamp: new Date().toLocaleString()
    };
    setAuditLogs(prev => [log, ...prev]);
    return true;
  };

  const handleGenerateInvitation = () => {
    const newCode: InvitationCode = {
      id: `inv-${Date.now()}`,
      code: `KLE-PROF-${Math.floor(1000 + Math.random() * 9000)}`,
      generatedBy: `${currentUser.name} (Principal)`,
      status: 'Unused',
      createdAt: new Date().toLocaleString(),
      expiresAt: '2026-06-01 12:00 PM'
    };
    setInvitations(prev => [newCode, ...prev]);

    const log: AuditLog = {
      id: `aud-${Date.now()}`,
      actorName: currentUser.name,
      actorRole: currentUser.role,
      action: 'Generated Professor Invitation Code',
      target: newCode.code,
      timestamp: new Date().toLocaleString()
    };
    setAuditLogs(prev => [log, ...prev]);
  };

  const handleToggleUserStatus = (userId: string) => {
    setUsers(prev => {
      const user = prev[userId];
      if (!user) return prev;
      const updatedStatus = user.status === 'active' ? 'deactivated' : 'active';
      return { ...prev, [userId]: { ...user, status: updatedStatus } };
    });

    const targetUser = users[userId];
    const log: AuditLog = {
      id: `aud-${Date.now()}`,
      actorName: currentUser.name,
      actorRole: currentUser.role,
      action: 'Toggled User Account Status',
      target: targetUser?.name || userId,
      timestamp: new Date().toLocaleString()
    };
    setAuditLogs(prev => [log, ...prev]);
  };

  const handleDeleteStudentAccount = (userId: string) => {
    if (currentUser.role !== 'principal') {
      alert('Access Denied: Permanent deletion is restricted to Principals only.');
      return;
    }

    const student = users[userId];
    setUsers(prev => {
      const copy = { ...prev };
      delete copy[userId];
      return copy;
    });

    const log: AuditLog = {
      id: `aud-${Date.now()}`,
      actorName: currentUser.name,
      actorRole: 'principal',
      action: 'Permanently Deleted Student Account',
      target: student?.name || userId,
      timestamp: new Date().toLocaleString()
    };
    setAuditLogs(prev => [log, ...prev]);
  };

  const handleUpdateStudentProfile = (userId: string, name: string, course: string, semester: number) => {
    setUsers(prev => {
      const u = prev[userId];
      if (!u) return prev;
      return { ...prev, [userId]: { ...u, name, course, semester } };
    });

    const log: AuditLog = {
      id: `aud-${Date.now()}`,
      actorName: currentUser.name,
      actorRole: currentUser.role,
      action: 'Updated Student Profile',
      target: name,
      timestamp: new Date().toLocaleString()
    };
    setAuditLogs(prev => [log, ...prev]);
  };

  const handleUpdateUserRole = (userId: string, newRole: UserProfile['role']) => {
    setUsers(prev => {
      const u = prev[userId];
      if (!u) return prev;
      return { ...prev, [userId]: { ...u, role: newRole } };
    });
  };

  const handleRegisterEvent = (newReg: Omit<EventRegistration, 'id' | 'registeredAt'>) => {
    const reg: EventRegistration = {
      ...newReg,
      id: `reg-${Date.now()}`,
      registeredAt: new Date().toLocaleString()
    };
    setRegistrations(prev => [reg, ...prev]);
  };

  const handleCancelRegistration = (regId: string) => {
    setRegistrations(prev => prev.map(r => r.id === regId ? { ...r, status: 'Cancelled' } : r));
  };

  const handleCreateEvent = (newEvent: Omit<KLEEvent, 'id'>) => {
    const ev: KLEEvent = {
      ...newEvent,
      id: `evt-${Date.now()}`
    };
    setEvents(prev => [ev, ...prev]);
  };

  const handleCreatePlacement = (newPlc: Omit<PlacementDrive, 'id'>) => {
    const plc: PlacementDrive = {
      ...newPlc,
      id: `plc-${Date.now()}`
    };
    setPlacements(prev => [plc, ...prev]);
  };

  const handleUpdateEventWorkflowStatus = (eventId: string, status: 'Published' | 'Draft') => {
    setEvents(prev => prev.map(e => e.id === eventId ? { ...e, workflowStatus: status } : e));
  };

  return (
    <div className="min-h-screen bg-[#f7d9c6] text-[#1d1a1c] flex flex-col font-urbanist selection:bg-[#f39419] selection:text-white">
      <CustomCursor />
      <RecentPlacementSpotlight />

      {/* Home Stage (Landing Page) */}
      {appStage === 'home' && (
        <>
          <Navbar 
            currentUser={currentUser}
            onSwitchUser={handleSwitchUser}
            onLogout={() => setAppStage('auth')}
            currentActivePage={currentActivePage}
            onNavigate={(page) => setCurrentActivePage(page)}
          />

          <main className="flex-grow max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {currentActivePage === 'about' && <AboutPage />}
            {currentActivePage === 'contact' && <ContactPage />}

            {currentActivePage === 'dashboard' && (
              <StudentDashboard 
                currentUser={currentUser}
                events={events}
                registrations={[]}
                placements={placements}
                onRegisterEvent={handleRegisterEvent}
                onCancelRegistration={handleCancelRegistration}
                isGuest={true}
                onRequireAuth={() => setAppStage('auth')}
              />
            )}
          </main>

          <Footer />
        </>
      )}

      {/* Auth Gateway Stage */}
      {appStage === 'auth' && (
        <AuthGateway 
          invitations={invitations}
          onLoginSuccess={handleLoginSuccess}
          onRegisterStudent={handleRegisterStudent}
          onRedeemInvitation={handleRedeemInvitation}
        />
      )}

      {/* Main App Stage */}
      {appStage === 'main' && (
        <>
          <Navbar 
            currentUser={currentUser}
            onSwitchUser={handleSwitchUser}
            onLogout={() => setAppStage('home')}
            currentActivePage={currentActivePage}
            onNavigate={(page) => setCurrentActivePage(page)}
            isLoggedIn={true}
          />

          <main className="flex-grow max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {currentActivePage === 'about' && <AboutPage />}
            {currentActivePage === 'contact' && <ContactPage />}

            {currentActivePage === 'dashboard' && (
              <>
                {currentUser.role === 'student' && (
                  <StudentDashboard 
                    currentUser={currentUser}
                    events={events}
                    registrations={registrations}
                    placements={placements}
                    onRegisterEvent={handleRegisterEvent}
                    onCancelRegistration={handleCancelRegistration}
                  />
                )}

                {currentUser.role === 'professor' && (
                  <ProfessorDashboard 
                    currentUser={currentUser}
                    users={users}
                    events={events}
                    placements={placements}
                    onCreateEvent={handleCreateEvent}
                    onCreatePlacementDrive={handleCreatePlacement}
                    onToggleUserStatus={handleToggleUserStatus}
                    onUpdateStudentProfile={handleUpdateStudentProfile}
                  />
                )}

                {currentUser.role === 'principal' && (
                  <PrincipalDashboard 
                    currentUser={currentUser}
                    users={users}
                    invitations={invitations}
                    events={events}
                    placements={placements}
                    onGenerateInvitation={handleGenerateInvitation}
                    onToggleUserStatus={handleToggleUserStatus}
                    onDeleteStudentAccount={handleDeleteStudentAccount}
                    onUpdateStudentProfile={handleUpdateStudentProfile}
                    onUpdateEventWorkflowStatus={handleUpdateEventWorkflowStatus}
                  />
                )}

                {currentUser.role === 'admin' && (
                  <MainAdminDashboard 
                    currentUser={currentUser}
                    users={users}
                    auditLogs={auditLogs}
                    errorLogs={errorLogs}
                    onUpdateUserRole={handleUpdateUserRole}
                    onToggleUserStatus={handleToggleUserStatus}
                  />
                )}
              </>
            )}
          </main>

          <Footer />
        </>
      )}
    </div>
  );
}
