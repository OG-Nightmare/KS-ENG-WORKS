import type { APIRoute } from 'astro';
import { isAuthenticated, setSessionCookie, verifyAdminPassword } from '@/lib/auth';
import { getLeadAnalytics, listLeads, updateLead, type LeadStatus } from '@/lib/db';

export const prerender = false;

const VALID_STATUSES = new Set<LeadStatus>(['New', 'Contacted', 'Qualified', 'Converted', 'Closed']);

export const GET: APIRoute = async ({ cookies, url }) => {
  if (!isAuthenticated(cookies)) {
    return new Response(JSON.stringify({ error: 'Unauthorized' }), {
      status: 401,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const status = url.searchParams.get('status') || 'ALL';
  const category = url.searchParams.get('category') || 'ALL';
  const q = url.searchParams.get('q') || '';
  const format = url.searchParams.get('format');

  const leads = listLeads({ status, category, q });

  if (format === 'csv') {
    const headers = [
      'Ref ID',
      'Date',
      'Status',
      'Full Name',
      'Organization',
      'Email',
      'Phone',
      'Vehicle Category',
      'Project Context',
      'Vehicles Required',
      'Budget',
      'Timeline',
      'Preferred Contact',
      'Origin Page',
      'UTM Source',
      'Description',
      'Internal Notes',
    ];
    const escapeCsv = (v: string) => `"${String(v ?? '').replace(/"/g, '""')}"`;
    const rows = leads.map((l) =>
      [
        l.ref_id,
        l.created_at,
        l.status,
        l.full_name,
        l.organization,
        l.email,
        l.phone,
        l.vehicle_category,
        l.project_context,
        l.vehicle_count,
        l.budget,
        l.timeline,
        l.preferred_contact,
        l.origin_page,
        l.utm_source,
        l.description,
        l.internal_notes,
      ]
        .map(escapeCsv)
        .join(',')
    );
    const csv = [headers.join(','), ...rows].join('\r\n');
    return new Response(csv, {
      status: 200,
      headers: {
        'Content-Type': 'text/csv; charset=utf-8',
        'Content-Disposition': `attachment; filename="ks-leads-${new Date().toISOString().slice(0, 10)}.csv"`,
      },
    });
  }

  return new Response(JSON.stringify({ leads, analytics: getLeadAnalytics() }), {
    status: 200,
    headers: { 'Content-Type': 'application/json' },
  });
};

export const POST: APIRoute = async ({ request, cookies }) => {
  const body = (await request.json().catch(() => ({}))) as { password?: string };
  if (!verifyAdminPassword(body.password || '')) {
    return new Response(JSON.stringify({ ok: false, error: 'Invalid credentials or ADMIN_PASSWORD not configured.' }), {
      status: 401,
      headers: { 'Content-Type': 'application/json' },
    });
  }
  setSessionCookie(cookies);
  return new Response(JSON.stringify({ ok: true }), {
    status: 200,
    headers: { 'Content-Type': 'application/json' },
  });
};

export const PATCH: APIRoute = async ({ request, cookies }) => {
  if (!isAuthenticated(cookies)) {
    return new Response(JSON.stringify({ error: 'Unauthorized' }), {
      status: 401,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const body = (await request.json().catch(() => ({}))) as {
    id?: number;
    status?: LeadStatus;
    internal_notes?: string;
  };

  if (!body.id) {
    return new Response(JSON.stringify({ error: 'Lead ID required' }), { status: 400 });
  }
  if (body.status && !VALID_STATUSES.has(body.status)) {
    return new Response(JSON.stringify({ error: 'Invalid status' }), { status: 400 });
  }

  const updated = updateLead(Number(body.id), {
    status: body.status,
    internal_notes: body.internal_notes,
  });

  if (!updated) {
    return new Response(JSON.stringify({ error: 'Lead not found' }), { status: 404 });
  }

  return new Response(JSON.stringify({ ok: true, lead: updated }), {
    status: 200,
    headers: { 'Content-Type': 'application/json' },
  });
};
