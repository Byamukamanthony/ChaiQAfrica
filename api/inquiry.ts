import type { IncomingMessage, ServerResponse } from 'node:http';
import process from 'node:process';

// Server-side hidden destination address; never exposed to client code or API responses.
const INQUIRY_RECIPIENT = (
  process.env.INQUIRY_RECIPIENT_EMAIL || 'anthonykuc8@gmail.com'
).trim();

function sanitizeLine(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value
    .replace(/[\r\n]+/g, ' ')
    .replace(/[<>]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, maxLen);
}

function sanitizeMultiline(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value
    .replace(/\r\n/g, '\n')
    .replace(/[<>]/g, '')
    .trim()
    .slice(0, maxLen);
}

function escapeHtml(input: string): string {
  return input
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function extractReplyEmail(raw: string): string | undefined {
  const trimmed = raw.trim();
  if (
    trimmed.length <= 120 &&
    /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmed) &&
    !/[\r\n]/.test(trimmed)
  ) {
    return trimmed;
  }
  return undefined;
}

async function readJsonBody(req: IncomingMessage & { body?: unknown }): Promise<Record<string, unknown>> {
  if (req.body && typeof req.body === 'object') {
    return req.body as Record<string, unknown>;
  }
  const chunks: Buffer[] = [];
  let total = 0;
  for await (const chunk of req) {
    const buf = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk);
    total += buf.length;
    if (total > 32768) {
      throw new Error('Payload too large');
    }
    chunks.push(buf);
  }
  const raw = Buffer.concat(chunks).toString('utf8');
  return raw ? (JSON.parse(raw) as Record<string, unknown>) : {};
}

function sendJson(res: ServerResponse, status: number, payload: unknown) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.end(JSON.stringify(payload));
}

export default async function handler(
  req: IncomingMessage & { body?: unknown },
  res: ServerResponse
) {
  res.setHeader('X-Robots-Tag', 'noindex, nofollow');
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    sendJson(res, 405, { ok: false, error: 'Method not allowed' });
    return;
  }

  let body: Record<string, unknown>;
  try {
    body = await readJsonBody(req);
  } catch {
    sendJson(res, 400, { ok: false, error: 'Invalid request body' });
    return;
  }

  if (typeof body.websiteTrap === 'string' && body.websiteTrap.trim().length > 0) {
    sendJson(res, 200, { ok: true, referenceId: 'CQ-REQ-RECEIVED' });
    return;
  }

  const mode = body.mode === 'demo' ? 'demo' : 'partnership';
  const fullName = sanitizeLine(body.fullName, 80);
  const organization = sanitizeLine(body.organization, 120);
  const institutionType = sanitizeLine(body.institutionType, 80);
  const roleTitle = sanitizeLine(body.roleTitle, 80);
  const regionCountry = sanitizeLine(body.regionCountry, 80);
  const contactChannel =
    body.contactChannel === 'Work Contact' ? 'Work Contact' : 'Phone / WhatsApp';
  const contactValue = sanitizeLine(body.contactValue, 120);
  const focusInterest = sanitizeLine(body.focusInterest, 120);
  const message = sanitizeMultiline(body.message, 1200);
  const consentAccepted = body.consentAccepted === true;

  if (
    fullName.length < 2 ||
    organization.length < 2 ||
    regionCountry.length < 2 ||
    contactValue.length < 6 ||
    message.length < 15 ||
    !consentAccepted
  ) {
    sendJson(res, 400, {
      ok: false,
      error: 'Please complete all required inquiry fields and confirm consent.',
    });
    return;
  }

  const now = Date.now();
  const prefix = mode === 'demo' ? 'CQ-DEMO' : 'CQ-PARTNER';
  const referenceId = `${prefix}-${String(now).slice(-5)}`;
  const kindLabel =
    mode === 'demo' ? 'Demonstration Request' : 'Partnership Inquiry';
  const subject = `[chaiQ] ${kindLabel} (${referenceId}) — ${organization}`;
  const replyTo = extractReplyEmail(contactValue);

  const plainText = [
    `Reference: ${referenceId}`,
    `Inquiry Type: ${kindLabel}`,
    `Full Name: ${fullName}`,
    `Organisation: ${organization} (${institutionType})`,
    `Role / Title: ${roleTitle || 'Not specified'}`,
    `District / Country: ${regionCountry}`,
    `Preferred Reply Channel: ${contactChannel}`,
    `Contact Detail: ${contactValue}`,
    `Focus Area: ${focusInterest}`,
    `Consent Confirmed: Yes`,
    '',
    'Operational Context & Goals:',
    message,
  ].join('\n');

  try {
    const resendApiKey = process.env.RESEND_API_KEY?.trim();
    if (resendApiKey) {
      const resendRes = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from:
            process.env.INQUIRY_FROM_EMAIL?.trim() ||
            'chaiQ Inquiries <onboarding@resend.dev>',
          to: [INQUIRY_RECIPIENT],
          ...(replyTo ? { reply_to: replyTo } : {}),
          subject,
          text: plainText,
          html: `<pre style="font-family:sans-serif;white-space:pre-wrap;line-height:1.6;">${escapeHtml(
            plainText
          )}</pre>`,
        }),
      });
      if (!resendRes.ok) {
        throw new Error('Resend delivery failed');
      }
    } else {
      const originHeader =
        (typeof req.headers.origin === 'string' && req.headers.origin) ||
        'https://chaiqafrica.site';
      const relayRes = await fetch(
        `https://formsubmit.co/ajax/${encodeURIComponent(INQUIRY_RECIPIENT)}`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
            Origin: originHeader,
            Referer: originHeader,
          },
          body: JSON.stringify({
            _subject: subject,
            _template: 'table',
            _captcha: 'false',
            ...(replyTo ? { email: replyTo, _replyto: replyTo } : {}),
            reference: referenceId,
            inquiry_type: kindLabel,
            full_name: fullName,
            organisation: organization,
            organisation_type: institutionType,
            role_title: roleTitle || 'Not specified',
            region_country: regionCountry,
            preferred_channel: contactChannel,
            contact_detail: contactValue,
            focus_area: focusInterest,
            message,
          }),
        }
      );
      if (!relayRes.ok) {
        throw new Error('Relay delivery failed');
      }
    }

    sendJson(res, 200, { ok: true, referenceId, mode });
  } catch {
    sendJson(res, 502, {
      ok: false,
      error: 'Unable to dispatch your inquiry right now. Please try again in a moment.',
    });
  }
}
