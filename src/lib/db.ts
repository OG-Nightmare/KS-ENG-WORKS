import { DatabaseSync } from 'node:sqlite';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

export type LeadStatus = 'New' | 'Contacted' | 'Qualified' | 'Converted' | 'Closed';

export interface LeadRecord {
  id: number;
  ref_id: string;
  created_at: string;
  full_name: string;
  organization: string;
  email: string;
  phone: string;
  vehicle_category: string;
  project_context: string;
  description: string;
  budget: string;
  timeline: string;
  vehicle_count: string;
  preferred_contact: string;
  attachment_name: string;
  origin_page: string;
  utm_source: string;
  utm_medium: string;
  utm_campaign: string;
  status: LeadStatus;
  internal_notes: string;
}

let dbInstance: DatabaseSync | null = null;

function getDb(): DatabaseSync {
  if (dbInstance) return dbInstance;
  const defaultPath = process.env.VERCEL ? '/tmp/leads.sqlite' : path.join(process.cwd(), 'data', 'leads.sqlite');
  const dbPath = process.env.LEADS_DB_PATH || defaultPath;
  fs.mkdirSync(path.dirname(dbPath), { recursive: true });
  const db = new DatabaseSync(dbPath);
  db.exec(`
    CREATE TABLE IF NOT EXISTS leads (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      ref_id TEXT NOT NULL UNIQUE,
      created_at TEXT NOT NULL,
      full_name TEXT NOT NULL,
      organization TEXT NOT NULL,
      email TEXT NOT NULL,
      phone TEXT NOT NULL,
      vehicle_category TEXT NOT NULL,
      project_context TEXT DEFAULT '',
      description TEXT NOT NULL,
      budget TEXT DEFAULT '',
      timeline TEXT DEFAULT '',
      vehicle_count TEXT DEFAULT '',
      preferred_contact TEXT DEFAULT 'Phone',
      attachment_name TEXT DEFAULT '',
      origin_page TEXT DEFAULT '/',
      utm_source TEXT DEFAULT '',
      utm_medium TEXT DEFAULT '',
      utm_campaign TEXT DEFAULT '',
      status TEXT NOT NULL DEFAULT 'New',
      internal_notes TEXT DEFAULT '',
      dedupe_hash TEXT NOT NULL
    );
    CREATE INDEX IF NOT EXISTS idx_leads_created ON leads(created_at DESC);
    CREATE INDEX IF NOT EXISTS idx_leads_status ON leads(status);
    CREATE INDEX IF NOT EXISTS idx_leads_dedupe ON leads(dedupe_hash);
  `);
  dbInstance = db;
  return db;
}

export function generateRefId(): string {
  const datePart = new Date().toISOString().slice(0, 10).replace(/-/g, '');
  const rand = crypto.randomBytes(3).toString('hex').toUpperCase();
  return `KSE-${datePart}-${rand}`;
}

export function computeDedupeHash(email: string, vehicleCategory: string, description: string): string {
  const normalized = `${email.trim().toLowerCase()}|${vehicleCategory.trim().toLowerCase()}|${description.trim().toLowerCase().slice(0, 120)}`;
  return crypto.createHash('sha256').update(normalized).digest('hex');
}

export function isDuplicateLead(dedupeHash: string): boolean {
  const db = getDb();
  const cutoff = new Date(Date.now() - 10 * 60 * 1000).toISOString();
  const row = db
    .prepare('SELECT id FROM leads WHERE dedupe_hash = ? AND created_at > ? LIMIT 1')
    .get(dedupeHash, cutoff) as { id: number } | undefined;
  return Boolean(row);
}

export function insertLead(input: Omit<LeadRecord, 'id' | 'ref_id' | 'created_at' | 'status' | 'internal_notes'> & { dedupe_hash: string }): LeadRecord {
  const db = getDb();
  const ref_id = generateRefId();
  const created_at = new Date().toISOString();
  const stmt = db.prepare(`
    INSERT INTO leads (
      ref_id, created_at, full_name, organization, email, phone,
      vehicle_category, project_context, description, budget, timeline,
      vehicle_count, preferred_contact, attachment_name, origin_page,
      utm_source, utm_medium, utm_campaign, status, internal_notes, dedupe_hash
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'New', '', ?)
  `);
  const info = stmt.run(
    ref_id,
    created_at,
    input.full_name,
    input.organization,
    input.email,
    input.phone,
    input.vehicle_category,
    input.project_context,
    input.description,
    input.budget,
    input.timeline,
    input.vehicle_count,
    input.preferred_contact,
    input.attachment_name,
    input.origin_page,
    input.utm_source,
    input.utm_medium,
    input.utm_campaign,
    input.dedupe_hash
  );
  return getLeadById(Number(info.lastInsertRowid))!;
}

export function getLeadById(id: number): LeadRecord | null {
  const db = getDb();
  const row = db.prepare('SELECT * FROM leads WHERE id = ?').get(id) as LeadRecord | undefined;
  return row ?? null;
}

export function listLeads(filters?: { status?: string; category?: string; q?: string }): LeadRecord[] {
  const db = getDb();
  const clauses: string[] = [];
  const params: string[] = [];

  if (filters?.status && filters.status !== 'ALL') {
    clauses.push('status = ?');
    params.push(filters.status);
  }
  if (filters?.category && filters.category !== 'ALL') {
    clauses.push('vehicle_category = ?');
    params.push(filters.category);
  }
  if (filters?.q) {
    clauses.push('(full_name LIKE ? OR organization LIKE ? OR email LIKE ? OR ref_id LIKE ?)');
    const like = `%${filters.q}%`;
    params.push(like, like, like, like);
  }

  const where = clauses.length ? `WHERE ${clauses.join(' AND ')}` : '';
  return db.prepare(`SELECT * FROM leads ${where} ORDER BY created_at DESC`).all(...params) as unknown as LeadRecord[];
}

export function updateLead(id: number, updates: { status?: LeadStatus; internal_notes?: string }): LeadRecord | null {
  const db = getDb();
  const existing = getLeadById(id);
  if (!existing) return null;
  const nextStatus = updates.status ?? existing.status;
  const nextNotes = updates.internal_notes ?? existing.internal_notes;
  db.prepare('UPDATE leads SET status = ?, internal_notes = ? WHERE id = ?').run(nextStatus, nextNotes, id);
  return getLeadById(id);
}

export function getLeadAnalytics() {
  const leads = listLeads();
  const byStatus: Record<LeadStatus, number> = {
    New: 0,
    Contacted: 0,
    Qualified: 0,
    Converted: 0,
    Closed: 0,
  };
  const byCategory: Record<string, number> = {};
  const bySource: Record<string, number> = {};
  const byMonth: Record<string, number> = {};

  for (const lead of leads) {
    byStatus[lead.status] = (byStatus[lead.status] || 0) + 1;
    byCategory[lead.vehicle_category] = (byCategory[lead.vehicle_category] || 0) + 1;
    const src = lead.utm_source || 'Direct / Organic';
    bySource[src] = (bySource[src] || 0) + 1;
    const month = lead.created_at.slice(0, 7);
    byMonth[month] = (byMonth[month] || 0) + 1;
  }

  return {
    total: leads.length,
    byStatus,
    byCategory,
    bySource,
    byMonth,
  };
}
