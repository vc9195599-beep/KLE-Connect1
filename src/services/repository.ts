/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { KLEEvent, EventRegistration, ProfessorRequest, PlacementDrive, AuditLog, UserProfile } from '../types';
import { supabaseRepository } from './supabaseRepository';

export interface IKLEDataRepository {
  getEvents(): Promise<KLEEvent[]>;
  createEvent(event: Omit<KLEEvent, 'id'>): Promise<KLEEvent>;
  getRegistrations(): Promise<EventRegistration[]>;
  createRegistration(reg: Omit<EventRegistration, 'id' | 'registeredAt'>): Promise<EventRegistration>;
  updateRegistrationStatus(id: string, status: 'Selected' | 'Not selected' | 'Pending' | 'Cancelled'): Promise<void>;
  getProfessorRequests(): Promise<ProfessorRequest[]>;
  updateProfessorRequest(id: string, status: 'approved' | 'rejected'): Promise<void>;
  getPlacementDrives(): Promise<PlacementDrive[]>;
  createPlacementDrive(drive: Omit<PlacementDrive, 'id'>): Promise<PlacementDrive>;
  getAuditLogs(): Promise<AuditLog[]>;
  logAudit(action: string, actor: string, target: string): Promise<void>;
}

export const repository = supabaseRepository;
