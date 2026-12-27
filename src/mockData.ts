/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { UserProfile, InvitationCode, KLEEvent, EventRegistration, PlacementDrive, AuditLog, ErrorLog, ProfessorRequest } from './types';

export const COLLEGES = [
  { id: 'kle-main-campus', name: 'KLE Society Main Campus', branchCode: 'KLE-MC', location: 'Hubballi / Belagavi' }
];

export const INITIAL_USERS: Record<string, UserProfile> = {
  admin: {
    id: 'u-admin-1',
    name: 'Shivanand Joshi',
    email: 'admin@kleconnect.edu.in',
    role: 'admin',
    branch: 'Central Administration',
    course: 'Administration',
    semester: 8,
    batchYear: 'Staff',
    phoneNumber: '+91 98800 99880',
    registerNumber: 'ADM-001',
    staffId: 'STF-001',
    status: 'active',
    professorStatus: 'approved',
    createdAt: '2026-01-10 10:00 AM',
    collegeName: 'KLE Society Main Campus',
    collegeId: 'kle-main-campus'
  },
  principal: {
    id: 'u-prin-1',
    name: 'Dr. Ashok Shettar',
    email: 'principal@kleconnect.edu.in',
    role: 'principal',
    branch: 'Principal Office',
    course: 'Administration',
    semester: 8,
    batchYear: 'Staff',
    phoneNumber: '+91 836 2378300',
    registerNumber: 'PRIN-001',
    staffId: 'STF-002',
    status: 'active',
    professorStatus: 'approved',
    createdAt: '2026-01-12 11:30 AM',
    collegeName: 'KLE Society Main Campus',
    collegeId: 'kle-main-campus'
  },
  professor: {
    id: 'u-prof-1',
    name: 'Dr. Anand Kulkarni',
    email: 'anand.kulkarni@kleconnect.edu.in',
    role: 'professor',
    branch: 'Computer Science & Engineering',
    course: 'B.E. CSE',
    semester: 8,
    batchYear: 'Faculty',
    phoneNumber: '+91 94480 11223',
    registerNumber: 'PROF-101',
    staffId: 'STF-101',
    status: 'active',
    professorStatus: 'approved',
    createdAt: '2026-02-01 09:15 AM',
    collegeName: 'KLE Society Main Campus',
    collegeId: 'kle-main-campus'
  },
  studentEligible: {
    id: 'u-std-1',
    name: 'Rahul Patil',
    email: 'rahul.patil@kleconnect.edu.in',
    role: 'student',
    branch: 'Computer Science & Engineering',
    course: 'B.E. CSE',
    semester: 6, // 5th/6th sem eligible for placements
    batchYear: '2022-2026',
    phoneNumber: '+91 98765 43210',
    registerNumber: '01FE22BCS045',
    status: 'active',
    professorStatus: 'unrequested',
    createdAt: '2026-02-15 02:00 PM',
    collegeName: 'KLE Society Main Campus',
    collegeId: 'kle-main-campus'
  },
  studentJunior: {
    id: 'u-std-2',
    name: 'Sneha Deshmukh',
    email: 'sneha.deshmukh@kleconnect.edu.in',
    role: 'student',
    branch: 'Electronics & Communication',
    course: 'B.E. ECE',
    semester: 3, // 3rd sem (placements locked)
    batchYear: '2024-2028',
    phoneNumber: '+91 91234 56789',
    registerNumber: '01FE24BEC012',
    status: 'active',
    professorStatus: 'unrequested',
    createdAt: '2026-02-20 11:00 AM',
    collegeName: 'KLE Society Main Campus',
    collegeId: 'kle-main-campus'
  }
};

export const INITIAL_INVITATIONS: InvitationCode[] = [
  {
    id: 'inv-1',
    code: 'KLE-PROF-9821',
    generatedBy: 'Dr. Ashok Shettar (Principal)',
    status: 'Unused',
    createdAt: '2026-03-01 10:00 AM',
    expiresAt: '2026-04-01 10:00 AM'
  },
  {
    id: 'inv-2',
    code: 'KLE-PROF-4412',
    generatedBy: 'Dr. Ashok Shettar (Principal)',
    status: 'Redeemed',
    issuedToEmail: 'anand.kulkarni@kleconnect.edu.in',
    redeemedBy: 'Dr. Anand Kulkarni',
    createdAt: '2026-02-01 08:00 AM',
    expiresAt: '2026-03-01 08:00 AM'
  }
];

export const INITIAL_EVENTS: KLEEvent[] = [
  {
    id: 'evt-1',
    title: 'KLE National Hackathon 2026',
    category: 'Hackathons',
    description: 'A 36-hour inter-collegiate coding marathon tackling real-world problems in AI, Web3, and Sustainable Smart Cities.',
    posterUrl: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=800&auto=format&fit=crop&q=80',
    organisingClub: 'Google Developer Student Club & CSE Dept',
    organisingCollegeName: 'KLE Society Main Campus',
    venue: 'Main Auditorium & Innovation Lab',
    date: '2026-04-15',
    time: '09:00 AM - 09:00 PM',
    eligibilityScope: 'All Engineering & BCA/MCA Students',
    participationInstructions: 'Bring your own laptops and valid student ID cards. Free food provided.',
    contactName: 'Dr. Anand Kulkarni',
    contactDetails: 'hackathon2026@kleconnect.edu.in | +91 94480 11223',
    workflowStatus: 'Published',
    createdBy: 'Dr. Anand Kulkarni'
  },
  {
    id: 'evt-2',
    title: 'KLE Apex Cultural Fest — Rhythm 2026',
    category: 'Cultural',
    description: 'The annual extravaganza featuring Classical & Western Dance, Battle of the Bands, Fashion Show, and Drama.',
    posterUrl: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=800&auto=format&fit=crop&q=80',
    organisingClub: 'KLE Cultural Committee',
    organisingCollegeName: 'KLE Society Main Campus',
    venue: 'Open Air Theatre',
    date: '2026-04-22',
    time: '10:00 AM onwards',
    eligibilityScope: 'Open to all registered students',
    participationInstructions: 'Report 1 hour prior to event slot.',
    contactName: 'Dr. Ashok Shettar',
    contactDetails: 'rhythm2026@kleconnect.edu.in | +91 94490 22334',
    workflowStatus: 'Published',
    createdBy: 'Dr. Ashok Shettar'
  },
  {
    id: 'evt-3',
    title: 'AI & Generative Models Workshop',
    category: 'Technical',
    description: 'Deep dive into Large Language Models, prompt engineering, RAG architectures, and fine-tuning open-source weights.',
    posterUrl: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=800&auto=format&fit=crop&q=80',
    organisingClub: 'AI Research Club',
    organisingCollegeName: 'KLE Society Main Campus',
    venue: 'Computer Center Lab 4',
    date: '2026-05-02',
    time: '02:00 PM - 05:30 PM',
    eligibilityScope: 'CSE/ISE/MCA students in 4th, 6th, and 8th semester',
    participationInstructions: 'Basic Python programming required.',
    contactName: 'Dr. Anand Kulkarni',
    contactDetails: 'aiworkshop@kleconnect.edu.in',
    workflowStatus: 'Published',
    createdBy: 'Dr. Anand Kulkarni'
  },
  {
    id: 'evt-4',
    title: 'KLE Robotics & Autonomous Systems Arena',
    category: 'Technical',
    description: 'Line followers, maze solvers, and obstacle avoidance robotic combat showdown across university branches.',
    posterUrl: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=800&auto=format&fit=crop&q=80',
    organisingClub: 'Mechanical & Robotics Society',
    organisingCollegeName: 'KLE Society Main Campus',
    venue: 'Mechanical Workshop Quadrangle',
    date: '2026-05-10',
    time: '10:00 AM - 04:00 PM',
    eligibilityScope: 'All Engineering Students',
    participationInstructions: 'Teams must bring their custom-built wireless or wired robots.',
    contactName: 'Prof. Ramesh Patil',
    contactDetails: 'robotics@kleconnect.edu.in',
    workflowStatus: 'Published',
    createdBy: 'Dr. Anand Kulkarni'
  },
  {
    id: 'evt-5',
    title: 'KLE Literary, Debate & Quiz Championship 2026',
    category: 'Cultural',
    description: 'Test your wit, eloquence, and general awareness in parliamentary debates, extempore, and techno-general quizzes.',
    posterUrl: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?w=800&auto=format&fit=crop&q=80',
    organisingClub: 'KLE Literary & Debating Society',
    organisingCollegeName: 'KLE Society Main Campus',
    venue: 'Seminar Hall 2',
    date: '2026-05-18',
    time: '09:30 AM - 03:00 PM',
    eligibilityScope: 'Open to all students',
    participationInstructions: 'On-spot registrations allowed 30 mins prior.',
    contactName: 'Dr. Ashok Shettar',
    contactDetails: 'litclub@kleconnect.edu.in',
    workflowStatus: 'Published',
    createdBy: 'Dr. Ashok Shettar'
  },
  {
    id: 'evt-6',
    title: 'KLE Web3 & Decentralized App Hackathon',
    category: 'Hackathons',
    description: 'Build smart contracts, DeFi dashboards, and zero-knowledge identity protocols on Ethereum and Polygon testnets.',
    posterUrl: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=800&auto=format&fit=crop&q=80',
    organisingClub: 'Blockchain & Crypto Club',
    organisingCollegeName: 'KLE Society Main Campus',
    venue: 'Innovation Incubator Center',
    date: '2026-05-25',
    time: '09:00 AM - 08:00 PM',
    eligibilityScope: 'B.E./B.Tech CSE/ISE students',
    participationInstructions: 'Metamask wallet and testnet faucet required.',
    contactName: 'Dr. Anand Kulkarni',
    contactDetails: 'web3@kleconnect.edu.in',
    workflowStatus: 'Published',
    createdBy: 'Dr. Anand Kulkarni'
  }
];

export const INITIAL_REGISTRATIONS: EventRegistration[] = [
  {
    id: 'reg-1',
    eventId: 'evt-1',
    eventTitle: 'KLE National Hackathon 2026',
    organisingCollegeName: 'KLE Society Main Campus',
    studentId: 'u-std-1',
    studentName: 'Rahul Patil',
    registerNumber: '01FE22BCS045',
    phoneNumber: '+91 98765 43210',
    status: 'Selected',
    registeredAt: '2026-03-20 10:15 AM'
  }
];

export const INITIAL_PLACEMENTS: PlacementDrive[] = [
  {
    id: 'plc-1',
    companyName: 'Tata Consultancy Services (TCS Digital)',
    companyLogo: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=200&auto=format&fit=crop&q=80',
    companyOverview: 'Global leader in IT services, consulting, and business solutions.',
    jobRole: 'Systems Engineer / Digital Innovator',
    jobDescription: 'Designing robust backend microservices and cloud deployments.',
    location: 'Bengaluru / Pune / Hyderabad',
    employmentType: 'Full-time',
    compensation: '7.5 LPA',
    batch: '2026 Batch',
    eligibilityCriteria: 'B.E. / B.Tech / MCA with CGPA >= 7.0 (5th & 6th Semesters eligible).',
    hiringStages: ['Online Test', 'Technical Interview', 'HR Interview'],
    scheduleDate: '2026-04-28',
    status: 'Published',
    workflowStatus: 'Published'
  },
  {
    id: 'plc-2',
    companyName: 'Infosys (Power Programmer)',
    companyLogo: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=200&auto=format&fit=crop&q=80',
    companyOverview: 'Next-generation digital services and consulting leader.',
    jobRole: 'Specialist Programmer',
    jobDescription: 'High-end algorithm development and software engineering.',
    location: 'Mysuru / Bengaluru',
    employmentType: 'Full-time',
    compensation: '9.5 LPA',
    batch: '2026 Batch',
    eligibilityCriteria: 'B.E./B.Tech (CSE, ISE, ECE) with CGPA >= 7.5 (5th & 6th Semesters eligible).',
    hiringStages: ['HackWithInfy Coding Round', 'Technical Interview', 'HR Interview'],
    scheduleDate: '2026-05-05',
    status: 'Published',
    workflowStatus: 'Published'
  }
];

export const INITIAL_AUDIT_LOGS: AuditLog[] = [
  {
    id: 'aud-1',
    actorName: 'Shivanand Joshi',
    actorRole: 'admin',
    action: 'System Health Check & Analytics Review',
    target: 'Platform Metrics',
    timestamp: '2026-03-25 09:00 AM'
  },
  {
    id: 'aud-2',
    actorName: 'Dr. Ashok Shettar',
    actorRole: 'principal',
    action: 'Generated Professor Invitation Code',
    target: 'KLE-PROF-9821',
    timestamp: '2026-03-24 02:30 PM'
  }
];

export const INITIAL_ERROR_LOGS: ErrorLog[] = [
  {
    id: 'err-1',
    errorCode: 'AUTH_INVALID_TOKEN',
    message: 'Simulated expired session token rejected during API proxy handshake',
    path: '/api/v1/auth/verify',
    severity: 'Low',
    timestamp: '2026-03-24 11:15 AM'
  }
];

export const INITIAL_PROFESSOR_REQUESTS: ProfessorRequest[] = [
  {
    id: 'req-1',
    professorName: 'Dr. Anand Kulkarni',
    email: 'anand.kulkarni@kleconnect.edu.in',
    branch: 'Computer Science & Engineering',
    staffId: 'STF-101',
    status: 'approved',
    createdAt: '2026-02-01 09:00 AM'
  }
];

