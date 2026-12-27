/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { KLEEvent, EventRegistration, ProfessorRequest, PlacementDrive, AuditLog, UserProfile } from '../types';
import { supabase, isSupabaseConfigured, testSupabaseConnection } from '../utils/supabaseClient';
import { IKLEDataRepository } from './repository';
import { INITIAL_EVENTS, INITIAL_REGISTRATIONS, INITIAL_PROFESSOR_REQUESTS, INITIAL_PLACEMENTS, INITIAL_AUDIT_LOGS } from '../mockData';
import { logger } from '../utils/logger';

export class SupabaseKLEDataRepository implements IKLEDataRepository {
  private fallbackEvents: KLEEvent[] = [...INITIAL_EVENTS];
  private fallbackRegistrations: EventRegistration[] = [...INITIAL_REGISTRATIONS];
  private fallbackProfessorRequests: ProfessorRequest[] = [...INITIAL_PROFESSOR_REQUESTS];
  private fallbackPlacements: PlacementDrive[] = [...INITIAL_PLACEMENTS];
  private fallbackAuditLogs: AuditLog[] = [...INITIAL_AUDIT_LOGS];

  async getEvents(): Promise<KLEEvent[]> {
    if (!supabase || !isSupabaseConfigured) {
      return this.fallbackEvents;
    }
    try {
      const { data, error } = await supabase.from('events').select('*');
      if (error || !data || data.length === 0) {
        return this.fallbackEvents;
      }
      return data as KLEEvent[];
    } catch (e) {
      logger.error('Supabase getEvents exception:', e);
      return this.fallbackEvents;
    }
  }

  async createEvent(eventData: Omit<KLEEvent, 'id'>): Promise<KLEEvent> {
    const newEvent: KLEEvent = {
      ...eventData,
      id: `evt-${Date.now()}`
    };
    if (supabase && isSupabaseConfigured) {
      try {
        await supabase.from('events').insert([newEvent]);
      } catch (e) {
        logger.error('Supabase createEvent exception:', e);
      }
    }
    this.fallbackEvents.unshift(newEvent);
    logger.audit('CREATE_EVENT', eventData.createdBy, newEvent.title);
    return newEvent;
  }

  async getRegistrations(): Promise<EventRegistration[]> {
    if (!supabase || !isSupabaseConfigured) {
      return this.fallbackRegistrations;
    }
    try {
      const { data, error } = await supabase.from('registrations').select('*');
      if (error || !data || data.length === 0) {
        return this.fallbackRegistrations;
      }
      return data as EventRegistration[];
    } catch (e) {
      return this.fallbackRegistrations;
    }
  }

  async createRegistration(regData: Omit<EventRegistration, 'id' | 'registeredAt'>): Promise<EventRegistration> {
    const newReg: EventRegistration = {
      ...regData,
      id: `reg-${Date.now()}`,
      registeredAt: new Date().toLocaleString()
    };
    if (supabase && isSupabaseConfigured) {
      try {
        await supabase.from('registrations').insert([newReg]);
      } catch (e) {
        logger.error('Supabase createRegistration exception:', e);
      }
    }
    this.fallbackRegistrations.unshift(newReg);
    logger.audit('REGISTER_EVENT', regData.studentName, regData.eventTitle);
    return newReg;
  }

  async updateRegistrationStatus(id: string, status: 'Selected' | 'Not selected' | 'Pending' | 'Cancelled'): Promise<void> {
    if (supabase && isSupabaseConfigured) {
      try {
        await supabase.from('registrations').update({ status }).eq('id', id);
      } catch (e) {
        logger.error('Supabase updateRegistrationStatus exception:', e);
      }
    }
    this.fallbackRegistrations = this.fallbackRegistrations.map(r => r.id === id ? { ...r, status } : r);
    logger.audit(`UPDATE_REGISTRATION_${status.toUpperCase()}`, 'System', `Registration ${id}`);
  }

  async getProfessorRequests(): Promise<ProfessorRequest[]> {
    if (!supabase || !isSupabaseConfigured) {
      return this.fallbackProfessorRequests;
    }
    try {
      const { data, error } = await supabase.from('professor_requests').select('*');
      if (error || !data || data.length === 0) {
        return this.fallbackProfessorRequests;
      }
      return data as ProfessorRequest[];
    } catch (e) {
      return this.fallbackProfessorRequests;
    }
  }

  async updateProfessorRequest(id: string, status: 'approved' | 'rejected'): Promise<void> {
    if (supabase && isSupabaseConfigured) {
      try {
        await supabase.from('professor_requests').update({ status }).eq('id', id);
      } catch (e) {
        logger.error('Supabase updateProfessorRequest exception:', e);
      }
    }
    this.fallbackProfessorRequests = this.fallbackProfessorRequests.map(r => r.id === id ? { ...r, status } : r);
    logger.audit(`PROFESSOR_REQUEST_${status.toUpperCase()}`, 'Principal', `Request ${id}`);
  }

  async getPlacementDrives(): Promise<PlacementDrive[]> {
    if (!supabase || !isSupabaseConfigured) {
      return this.fallbackPlacements;
    }
    try {
      const { data, error } = await supabase.from('placements').select('*');
      if (error || !data || data.length === 0) {
        return this.fallbackPlacements;
      }
      return data as PlacementDrive[];
    } catch (e) {
      return this.fallbackPlacements;
    }
  }

  async createPlacementDrive(driveData: Omit<PlacementDrive, 'id'>): Promise<PlacementDrive> {
    const newDrive: PlacementDrive = {
      ...driveData,
      id: `plc-${Date.now()}`
    };
    if (supabase && isSupabaseConfigured) {
      try {
        await supabase.from('placements').insert([newDrive]);
      } catch (e) {
        logger.error('Supabase createPlacementDrive exception:', e);
      }
    }
    this.fallbackPlacements.unshift(newDrive);
    logger.audit('CREATE_PLACEMENT_DRIVE', driveData.contactPerson || 'Placement Coordinator', newDrive.companyName);
    return newDrive;
  }

  async getAuditLogs(): Promise<AuditLog[]> {
    if (!supabase || !isSupabaseConfigured) {
      return this.fallbackAuditLogs;
    }
    try {
      const { data, error } = await supabase.from('audit_logs').select('*').order('timestamp', { ascending: false });
      if (error || !data || data.length === 0) {
        return this.fallbackAuditLogs;
      }
      return data as AuditLog[];
    } catch (e) {
      return this.fallbackAuditLogs;
    }
  }

  async logAudit(action: string, actor: string, target: string): Promise<void> {
    const log: AuditLog = {
      id: `aud-${Date.now()}`,
      actorName: actor,
      actorRole: 'system',
      action,
      target,
      timestamp: new Date().toLocaleString()
    };
    if (supabase && isSupabaseConfigured) {
      try {
        await supabase.from('audit_logs').insert([log]);
      } catch (e) {
        logger.error('Supabase logAudit exception:', e);
      }
    }
    this.fallbackAuditLogs.unshift(log);
    logger.audit(action, actor, target);
  }
}

// Supabase Storage Helper for profile photos and documents
export async function uploadFileToSupabaseStorage(file: File, bucket: string = 'profiles'): Promise<string | null> {
  if (!supabase || !isSupabaseConfigured) {
    console.warn('Supabase storage not configured. Returning local object URL.');
    return URL.createObjectURL(file);
  }
  try {
    const fileName = `${Date.now()}_${file.name}`;
    const { data, error } = await supabase.storage.from(bucket).upload(fileName, file);
    if (error) {
      console.error('Storage upload error:', error.message);
      return null;
    }
    const { data: publicUrlData } = supabase.storage.from(bucket).getPublicUrl(fileName);
    return publicUrlData.publicUrl;
  } catch (err) {
    console.error('Storage upload exception:', err);
    return null;
  }
}

export const supabaseRepository = new SupabaseKLEDataRepository();
