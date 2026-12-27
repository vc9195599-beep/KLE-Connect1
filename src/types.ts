/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type Role = 'student' | 'professor' | 'principal' | 'admin';

export type ProfessorStatus = 'unrequested' | 'pending' | 'approved' | 'rejected' | 'deactivated';

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  role: Role;
  branch: string;
  course: string;
  semester: number;
  batchYear: string;
  phoneNumber: string;
  registerNumber: string;
  staffId?: string;
  status: 'active' | 'deactivated';
  professorStatus: ProfessorStatus;
  createdAt: string;
  collegeName?: string;
  collegeId?: string;
}

export type InvitationStatus = 'Unused' | 'Redeemed' | 'Expired' | 'Revoked';

export interface InvitationCode {
  id: string;
  code: string;
  generatedBy: string;
  status: InvitationStatus;
  issuedToEmail?: string;
  redeemedBy?: string;
  createdAt: string;
  expiresAt: string;
}

export interface KLEEvent {
  id: string;
  title: string;
  category: 'Technical' | 'Cultural' | 'Hackathons';
  description: string;
  posterUrl: string;
  organisingClub: string;
  organisingCollegeName?: string;
  organisingCollegeId?: string;
  venue: string;
  date: string;
  time: string;
  eligibilityScope: string;
  participationInstructions: string;
  contactName?: string;
  contactDetails: string;
  workflowStatus: 'Published' | 'Draft' | 'Submitted';
  createdBy: string;
}

export interface EventRegistration {
  id: string;
  eventId: string;
  eventTitle: string;
  organisingCollegeName?: string;
  studentId: string;
  studentName: string;
  registerNumber: string;
  phoneNumber: string;
  semester?: number;
  isTeamRegistration?: boolean;
  teamName?: string;
  teamLeader?: string;
  teamMembers?: string[];
  status: 'Pending' | 'Selected' | 'Not selected' | 'Cancelled';
  registeredAt: string;
}

export interface PlacementDrive {
  id: string;
  companyName: string;
  companyLogo: string;
  companyOverview: string;
  jobRole: string;
  jobDescription: string;
  location: string;
  employmentType: 'Full-time' | 'Internship';
  compensation: string;
  batch: string;
  collegeScopeId?: string;
  eligibilityCriteria: string;
  hiringStages: string[];
  scheduleDate: string;
  instructions?: string;
  contactPerson?: string;
  status: 'Published' | 'Draft';
  workflowStatus?: 'Published' | 'Draft';
  updatesAndOutcomes?: string;
}

export interface AuditLog {
  id: string;
  actorName: string;
  actorRole: string;
  action: string;
  target: string;
  timestamp: string;
}

export interface ErrorLog {
  id: string;
  errorCode: string;
  message: string;
  path: string;
  severity: 'Low' | 'Medium' | 'High';
  timestamp: string;
}

export interface ProfessorRequest {
  id: string;
  professorName: string;
  email: string;
  branch: string;
  staffId: string;
  status: 'pending' | 'approved' | 'rejected';
  createdAt: string;
}

