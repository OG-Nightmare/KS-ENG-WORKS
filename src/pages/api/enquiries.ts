import type { APIRoute } from 'astro';
import { computeDedupeHash, insertLead, isDuplicateLead } from '@/lib/db';
import { sendEnquiryNotifications } from '@/lib/mailer';

export const prerender = false;

const rateLimitMap = new Map<string, { count: number; resetAt: number }>();
const RATE_LIMIT_MAX = 8;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const entry = rateLimitMap.get(ip);
  if (!entry || entry.resetAt < now) {
    rateLimitMap.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return true;
  }
  if (entry.count >= RATE_LIMIT_MAX) return false;
  entry.count += 1;
  return true;
}

const ALLOWED_EXTENSIONS = new Set(['.pdf', '.dwg', '.dxf', '.png', '.jpg', '.jpeg', '.doc', '.docx']);
const MAX_FILE_BYTES = 5 * 1024 * 1024;

export const POST: APIRoute = async ({ request, clientAddress }) => {
  const ip = clientAddress || request.headers.get('x-forwarded-for') || 'local';
  if (!checkRateLimit(ip)) {
    return new Response(
      JSON.stringify({ ok: false, error: 'Too many enquiries from this connection. Please try again in a few minutes.' }),
      { status: 429, headers: { 'Content-Type': 'application/json' } }
    );
  }

  try {
    const formData = await request.formData();

    // Honeypot spam trap
    const honeypot = String(formData.get('website_url') || '').trim();
    if (honeypot) {
      return new Response(JSON.stringify({ ok: false, error: 'Spam check failed.' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    const full_name = String(formData.get('full_name') || '').trim();
    const organization = String(formData.get('organization') || '').trim();
    const email = String(formData.get('email') || '').trim();
    const phone = String(formData.get('phone') || '').trim();
    const vehicle_category = String(formData.get('vehicle_category') || '').trim();
    const description = String(formData.get('description') || '').trim();
    const consent = formData.get('consent');

    if (!full_name || !organization || !email || !phone || !vehicle_category || !description) {
      return new Response(
        JSON.stringify({ ok: false, error: 'Please complete all required fields.' }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      );
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return new Response(
        JSON.stringify({ ok: false, error: 'Please enter a valid work email address.' }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      );
    }

    if (!consent) {
      return new Response(
        JSON.stringify({ ok: false, error: 'Please accept the privacy notice before submitting.' }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      );
    }

    // Optional file attachment validation
    let attachment_name = '';
    const file = formData.get('attachment');
    if (file instanceof File && file.size > 0) {
      if (file.size > MAX_FILE_BYTES) {
        return new Response(
          JSON.stringify({ ok: false, error: 'Attachment exceeds the 5 MB limit.' }),
          { status: 400, headers: { 'Content-Type': 'application/json' } }
        );
      }
      const ext = file.name.slice(file.name.lastIndexOf('.')).toLowerCase();
      if (!ALLOWED_EXTENSIONS.has(ext)) {
        return new Response(
          JSON.stringify({ ok: false, error: 'Unsupported file type. Allowed: PDF, DWG, DXF, PNG, JPG, DOC/DOCX.' }),
          { status: 400, headers: { 'Content-Type': 'application/json' } }
        );
      }
      attachment_name = file.name.replace(/[^a-zA-Z0-9._-]/g, '_');
    }

    const dedupe_hash = computeDedupeHash(email, vehicle_category, description);
    if (isDuplicateLead(dedupe_hash)) {
      return new Response(
        JSON.stringify({ ok: false, error: 'A matching enquiry was already received recently. Our team will respond shortly.' }),
        { status: 409, headers: { 'Content-Type': 'application/json' } }
      );
    }

    const lead = insertLead({
      full_name,
      organization,
      email,
      phone,
      vehicle_category,
      project_context: String(formData.get('project_context') || '').trim(),
      description,
      budget: String(formData.get('budget') || '').trim(),
      timeline: String(formData.get('timeline') || '').trim(),
      vehicle_count: String(formData.get('vehicle_count') || '').trim(),
      preferred_contact: String(formData.get('preferred_contact') || 'Phone').trim(),
      attachment_name,
      origin_page: String(formData.get('origin_page') || '/').trim(),
      utm_source: String(formData.get('utm_source') || '').trim(),
      utm_medium: String(formData.get('utm_medium') || '').trim(),
      utm_campaign: String(formData.get('utm_campaign') || '').trim(),
      dedupe_hash,
    });

    const mailStatus = await sendEnquiryNotifications(lead);

    return new Response(
      JSON.stringify({
        ok: true,
        ref_id: lead.ref_id,
        email_dispatched: mailStatus.sent,
      }),
      { status: 201, headers: { 'Content-Type': 'application/json' } }
    );
  } catch (err) {
    console.error('[POST /api/enquiries] Error:', err);
    return new Response(
      JSON.stringify({ ok: false, error: 'Unable to save your enquiry right now. Please contact us directly by phone or email.' }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }
};
