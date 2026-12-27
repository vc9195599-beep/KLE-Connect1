/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { UserProfile, Role, ProfessorStatus, InvitationCode } from '../types';
import { INITIAL_USERS } from '../mockData';
import { Button } from './ui/Button';
import { Card } from './ui/Card';
import { Input } from './ui/Input';
import { Badge } from './ui/Badge';
import { ErrorBanner, SuccessBanner } from './ui/States';
import { ShieldCheck, UserCheck, Lock, Mail, Phone, Building2, User, ArrowRight, KeyRound, UserPlus } from 'lucide-react';

interface AuthGatewayProps {
  onLoginSuccess: (user: UserProfile) => void;
  invitations: InvitationCode[];
  onRedeemInvitation: (code: string, name: string, email: string) => boolean;
  onRegisterStudent: (student: UserProfile) => boolean;
}

export const AuthGateway: React.FC<AuthGatewayProps> = ({
  onLoginSuccess,
  invitations,
  onRedeemInvitation,
  onRegisterStudent
}) => {
  // Exactly 2 public sign-in options: 'student' or 'professor' (Principal uses professor sign in)
  const [portalType, setPortalType] = useState<'student' | 'professor'>('student');
  const [authMode, setAuthMode] = useState<'signin' | 'signup'>('signin');

  // Student form state
  const [studentEmail, setStudentEmail] = useState('rahul.patil@kleconnect.edu.in');
  const [studentPassword, setStudentPassword] = useState('password123');

  // Student Signup state
  const [signupName, setSignupName] = useState('');
  const [signupEmail, setSignupEmail] = useState('');
  const [signupPassword, setSignupPassword] = useState('');
  const [signupCourse, setSignupCourse] = useState('B.E. Computer Science');
  const [signupBranch, setSignupBranch] = useState('Computer Science & Engineering');
  const [signupSemester, setSignupSemester] = useState(6);
  const [signupPhone, setSignupPhone] = useState('');
  const [signupRegNo, setSignupRegNo] = useState('');
  const [signupSuccess, setSignupSuccess] = useState(false);

  // Professor / Principal signin & invite state
  const [staffEmail, setStaffEmail] = useState('anand.kulkarni@kleconnect.edu.in');
  const [staffPassword, setStaffPassword] = useState('password123');
  const [isCreatingStaffAccount, setIsCreatingStaffAccount] = useState(false);
  const [staffName, setStaffName] = useState('');
  const [inviteCode, setInviteCode] = useState('');
  const [staffId, setStaffId] = useState('STF-102');
  const [staffRegSuccess, setStaffRegSuccess] = useState(false);

  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleStudentSignIn = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    const emailTrim = studentEmail.trim().toLowerCase();
    if (emailTrim === 'admin.secret@kleconnect.edu.in' && studentPassword === 'adminsecure2026') {
      onLoginSuccess(INITIAL_USERS.admin);
      return;
    }
    if ((emailTrim === 'principal.secret@kleconnect.edu.in' || emailTrim === 'principal@kleconnect.edu.in') && studentPassword === 'principalsecure2026') {
      onLoginSuccess(INITIAL_USERS.principal);
      return;
    }

    if (studentEmail.includes('rahul')) {
      onLoginSuccess(INITIAL_USERS.studentEligible);
    } else if (studentEmail.includes('sneha')) {
      onLoginSuccess(INITIAL_USERS.studentJunior);
    } else {
      onLoginSuccess({
        id: `u-std-${Date.now()}`,
        name: studentEmail.split('@')[0].replace('.', ' ').toUpperCase(),
        email: studentEmail,
        role: 'student',
        branch: 'Computer Science & Engineering',
        course: 'B.E. CSE',
        semester: 6,
        batchYear: '2022-2026',
        phoneNumber: '+91 98765 00000',
        registerNumber: '01FE22BCS999',
        status: 'active',
        professorStatus: 'unrequested',
        createdAt: new Date().toLocaleString()
      });
    }
  };

  const handleStudentSignUp = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (!signupName || !signupEmail || !signupPassword || !signupRegNo) {
      setErrorMessage('Please fill in all required student registration fields.');
      return;
    }

    const newStudent: UserProfile = {
      id: `u-std-${Date.now()}`,
      name: signupName,
      email: signupEmail,
      role: 'student',
      branch: signupBranch,
      course: signupCourse,
      semester: Number(signupSemester),
      batchYear: '2026-2030',
      phoneNumber: signupPhone || '+91 99000 11223',
      registerNumber: signupRegNo,
      status: 'active',
      professorStatus: 'unrequested',
      createdAt: new Date().toLocaleString()
    };

    const success = onRegisterStudent(newStudent);
    if (!success) {
      setErrorMessage('College registration number already exists. Please use a unique registration number.');
      return;
    }

    setSignupSuccess(true);
    setTimeout(() => {
      onLoginSuccess(newStudent);
    }, 1500);
  };

  const handleStaffSignIn = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    const emailTrim = staffEmail.trim().toLowerCase();
    if ((emailTrim === 'admin.secret@kleconnect.edu.in' && staffPassword === 'adminsecure2026') ||
        (emailTrim === 'admin@kleconnect.edu.in' && staffPassword === 'adminsecure2026')) {
      onLoginSuccess(INITIAL_USERS.admin);
      return;
    }

    if ((emailTrim === 'principal.secret@kleconnect.edu.in' || emailTrim === 'principal@kleconnect.edu.in') && staffPassword === 'principalsecure2026') {
      onLoginSuccess(INITIAL_USERS.principal);
      return;
    }

    if (emailTrim.includes('principal') || staffPassword === 'principalsecure2026') {
      onLoginSuccess(INITIAL_USERS.principal);
    } else if (emailTrim.includes('anand') || emailTrim.includes('professor') || emailTrim.includes('staff') || emailTrim.includes('kleconnect.edu.in')) {
      onLoginSuccess(INITIAL_USERS.professor);
    } else {
      setErrorMessage('Staff account not recognised. Please check your credentials or redeem an invitation code.');
    }
  };

  const handleRedeemInvite = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (!staffName || !staffEmail || !inviteCode) {
      setErrorMessage('Please fill in all fields including your invitation code.');
      return;
    }

    const redeemed = onRedeemInvitation(inviteCode, staffName, staffEmail);
    if (!redeemed) {
      setErrorMessage('Invalid, expired, or already redeemed invitation code.');
      return;
    }

    setStaffRegSuccess(true);
    setTimeout(() => {
      onLoginSuccess({
        id: `u-prof-${Date.now()}`,
        name: staffName,
        email: staffEmail,
        role: 'professor',
        branch: 'Computer Science & Engineering',
        course: 'B.E. CSE',
        semester: 8,
        batchYear: 'Faculty',
        phoneNumber: '+91 94480 00000',
        registerNumber: 'PROF-NEW',
        staffId: staffId,
        status: 'active',
        professorStatus: 'approved',
        createdAt: new Date().toLocaleString()
      });
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#102A56] via-[#1b477c] to-[#0b1d3a] flex flex-col justify-center items-center p-4 sm:p-8">
      <div className="max-w-md w-full mx-auto space-y-6">
        {/* Header Branding with Official KLE Logo */}
        <div className="text-center space-y-2">
          <div className="w-16 h-16 rounded-2xl bg-white p-2 flex items-center justify-center shadow-xl mx-auto">
            <img src="/assets/aistudio/KLE_LOGO_920949ec.png" alt="KLE Society Logo" className="w-full h-full object-contain" />
          </div>
          <h1 className="text-3xl font-black text-white tracking-tight">KLE Connect</h1>
          <p className="text-sm text-blue-200">College Event & Placement Information Platform</p>
        </div>

        {/* Portal Gateway Card */}
        <Card className="shadow-2xl border-white/20 bg-white/95 backdrop-blur-xl p-6 sm:p-8 rounded-3xl">
          {/* Exactly 2 Public Sign-in Options per Prompt instructions */}
          <div className="grid grid-cols-2 gap-2 p-1.5 bg-slate-100 rounded-2xl mb-6">
            <button
              onClick={() => { setPortalType('student'); setAuthMode('signin'); setErrorMessage(null); }}
              className={`py-3 text-xs font-extrabold rounded-xl transition-all ${
                portalType === 'student' ? 'bg-[#102A56] text-white shadow-md' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Student Sign In
            </button>
            <button
              onClick={() => { setPortalType('professor'); setIsCreatingStaffAccount(false); setErrorMessage(null); }}
              className={`py-3 text-xs font-extrabold rounded-xl transition-all ${
                portalType === 'professor' ? 'bg-[#102A56] text-white shadow-md' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Professor Sign In
            </button>
          </div>

          {errorMessage && <div className="mb-4"><ErrorBanner message={errorMessage} /></div>}

          {/* STUDENT PORTAL */}
          {portalType === 'student' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <span className="text-sm font-extrabold text-[#102A56]">
                  {authMode === 'signin' ? 'Student Sign In' : 'Direct Student Registration'}
                </span>
                <button
                  onClick={() => setAuthMode(authMode === 'signin' ? 'signup' : 'signin')}
                  className="text-xs font-bold text-[#F97316] hover:underline"
                >
                  {authMode === 'signin' ? 'New student? Register here' : 'Existing student? Sign in'}
                </button>
              </div>

              {authMode === 'signin' ? (
                <form onSubmit={handleStudentSignIn} className="space-y-4">
                  <Input
                    label="Official Email"
                    type="email"
                    required
                    value={studentEmail}
                    onChange={(e) => setStudentEmail(e.target.value)}
                    placeholder="student@kleconnect.edu.in"
                  />
                  <Input
                    label="Password"
                    type="password"
                    required
                    value={studentPassword}
                    onChange={(e) => setStudentPassword(e.target.value)}
                    placeholder="••••••••"
                  />
                  <Button type="submit" variant="accent" size="lg" className="w-full rounded-2xl">
                    Sign In as Student
                  </Button>
                </form>
              ) : (
                <form onSubmit={handleStudentSignUp} className="space-y-4">
                  {signupSuccess ? (
                    <SuccessBanner title="Registration Successful" message="Creating your verified student account..." />
                  ) : (
                    <>
                      <Input
                        label="Full Name *"
                        required
                        value={signupName}
                        onChange={(e) => setSignupName(e.target.value)}
                        placeholder="Rahul Patil"
                      />
                      <Input
                        label="Unique College Registration Number *"
                        required
                        value={signupRegNo}
                        onChange={(e) => setSignupRegNo(e.target.value)}
                        placeholder="01FE22BCS045"
                      />
                      <Input
                        label="Official Email *"
                        type="email"
                        required
                        value={signupEmail}
                        onChange={(e) => setSignupEmail(e.target.value)}
                        placeholder="rahul.patil@kleconnect.edu.in"
                      />
                      <div className="grid grid-cols-2 gap-3">
                        <Input
                          label="Course / Branch *"
                          required
                          value={signupCourse}
                          onChange={(e) => setSignupCourse(e.target.value)}
                          placeholder="B.E. CSE"
                        />
                        <div className="space-y-1">
                          <label className="block text-xs font-bold text-slate-700">Semester *</label>
                          <select
                            value={signupSemester}
                            onChange={(e) => setSignupSemester(Number(e.target.value))}
                            className="w-full py-3 px-4 bg-slate-50 border border-slate-200 rounded-2xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#102A56]"
                          >
                            {[1,2,3,4,5,6,7,8].map(sem => (
                              <option key={sem} value={sem}>{sem}th Semester {sem >= 5 ? '(Placements Open)' : ''}</option>
                            ))}
                          </select>
                        </div>
                      </div>
                      <Input
                        label="Phone Number *"
                        required
                        value={signupPhone}
                        onChange={(e) => setSignupPhone(e.target.value)}
                        placeholder="+91 98765 43210"
                      />
                      <Input
                        label="Password *"
                        type="password"
                        required
                        value={signupPassword}
                        onChange={(e) => setSignupPassword(e.target.value)}
                        placeholder="••••••••"
                      />
                      <Button type="submit" variant="primary" size="lg" className="w-full rounded-2xl">
                        Complete Student Registration
                      </Button>
                    </>
                  )}
                </form>
              )}
            </div>
          )}

          {/* PROFESSOR / PRINCIPAL PORTAL */}
          {portalType === 'professor' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <span className="text-sm font-extrabold text-[#102A56]">
                  {!isCreatingStaffAccount ? 'Professor & Principal Sign In' : 'Redeem Professor Invitation Code'}
                </span>
                <button
                  onClick={() => setIsCreatingStaffAccount(!isCreatingStaffAccount)}
                  className="text-xs font-bold text-[#F97316] hover:underline"
                >
                  {!isCreatingStaffAccount ? 'Have invitation code? Register' : 'Back to sign in'}
                </button>
              </div>

              {!isCreatingStaffAccount ? (
                <form onSubmit={handleStaffSignIn} className="space-y-4">
                  <Input
                    label="Official Staff Email (Principal / Professor / Admin)"
                    type="email"
                    required
                    value={staffEmail}
                    onChange={(e) => setStaffEmail(e.target.value)}
                    placeholder="staff@kleconnect.edu.in"
                  />
                  <Input
                    label="Password"
                    type="password"
                    required
                    value={staffPassword}
                    onChange={(e) => setStaffPassword(e.target.value)}
                    placeholder="••••••••"
                  />
                  <Button type="submit" variant="accent" size="lg" className="w-full rounded-2xl">
                    Sign In as Staff / Admin
                  </Button>
                  <div className="text-center text-[11px] text-slate-500">
                    Use demo buttons above for instant Main Admin, Principal, or Professor access.
                  </div>
                </form>
              ) : (
                <form onSubmit={handleRedeemInvite} className="space-y-4">
                  {staffRegSuccess ? (
                    <SuccessBanner title="Invitation Redeemed" message="Account activated successfully as Professor. Logging you in..." />
                  ) : (
                    <>
                      <p className="text-xs text-slate-600 bg-blue-50 p-3 rounded-xl border border-blue-100">
                        Enter your principal-issued single-use invitation code to activate your Professor account.
                      </p>
                      <Input
                        label="Full Name *"
                        required
                        value={staffName}
                        onChange={(e) => setStaffName(e.target.value)}
                        placeholder="Dr. Anand Kulkarni"
                      />
                      <Input
                        label="Official Email *"
                        type="email"
                        required
                        value={staffEmail}
                        onChange={(e) => setStaffEmail(e.target.value)}
                        placeholder="professor@kleconnect.edu.in"
                      />
                      <Input
                        label="Single-Use Invitation Code *"
                        required
                        value={inviteCode}
                        onChange={(e) => setInviteCode(e.target.value.toUpperCase())}
                        placeholder="e.g. KLE-PROF-9821"
                      />
                      <Input
                        label="Staff ID *"
                        required
                        value={staffId}
                        onChange={(e) => setStaffId(e.target.value)}
                        placeholder="STF-102"
                      />
                      <Button type="submit" variant="primary" size="lg" className="w-full rounded-2xl">
                        Activate Professor Account
                      </Button>
                    </>
                  )}
                </form>
              )}
            </div>
          )}
        </Card>

        <div className="text-center text-xs text-blue-300">
          KLE Connect &copy; 2026 KLE Society. Single-College Campus Platform.
        </div>
      </div>
    </div>
  );
};
