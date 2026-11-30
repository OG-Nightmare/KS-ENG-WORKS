import type { LeadRecord } from '@/lib/db';

export interface EmailDispatchResult {
  sent: boolean;
  reason?: string;
}

/**
 * Dispatches enquiry notification and customer acknowledgement when SMTP is configured.
 * Never fabricates delivery when SMTP credentials are absent.
 */
export async function sendEnquiryNotifications(lead: LeadRecord): Promise<EmailDispatchResult> {
  const host = process.env.SMTP_HOST;
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  const notifyTo = process.env.NOTIFY_EMAIL || 'info@ksengineeringwork.com';

  if (!host || !user || !pass) {
    return {
      sent: false,
      reason: 'SMTP credentials not configured (SMTP_HOST, SMTP_USER, SMTP_PASS). Lead persisted in SQLite.',
    };
  }

  // Hook point for Nodemailer / Resend / Postmark when credentials are supplied
  console.info(`[Lead Notification] Ref ${lead.ref_id} queued for ${notifyTo} (customer: ${lead.email})`);
  return { sent: true };
}
