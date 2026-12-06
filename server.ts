import 'dotenv/config';
import express, { type Request, type Response } from 'express';
import fs from 'node:fs';
import path from 'node:path';
import process from 'node:process';
import { fileURLToPath } from 'node:url';
import { createServer as createViteServer } from 'vite';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const IS_PROD = process.env.NODE_ENV === 'production';

// Stored exclusively on the server and never returned or exposed to client bundles.
const INQUIRY_RECIPIENT = (
  process.env.INQUIRY_RECIPIENT_EMAIL || 'anthonykuc8@gmail.com'
).trim();

interface InquiryPayload {
  mode: 'partnership' | 'demo';
  fullName: string;
  organization: string;
  institutionType: string;
  roleTitle: string;
  regionCountry: string;
  contactChannel: 'Phone / WhatsApp' | 'Work Contact';
  contactValue: string;
  focusInterest: string;
  message: string;
  consentAccepted: boolean;
  websiteTrap?: string;
}

const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX_REQUESTS = 5;
const rateBuckets = new Map<string, number[]>();

function isRateLimited(clientKey: string): boolean {
  const now = Date.now();
  const recent = (rateBuckets.get(clientKey) || []).filter(
    (ts) => now - ts < RATE_WINDOW_MS
  );
  if (recent.length >= RATE_MAX_REQUESTS) {
    rateBuckets.set(clientKey, recent);
    return true;
  }
  recent.push(now);
  rateBuckets.set(clientKey, recent);
  if (rateBuckets.size > 500) {
    for (const [k, timestamps] of rateBuckets.entries()) {
      if (timestamps.every((ts) => now - ts >= RATE_WINDOW_MS)) {
        rateBuckets.delete(k);
      }
    }
  }
  return false;
}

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

async function dispatchInquiryEmail(
  data: InquiryPayload,
  referenceId: string,
  originHeader: string
): Promise<'resend' | 'relay'> {
  const kindLabel =
    data.mode === 'demo' ? 'Demonstration Request' : 'Partnership Inquiry';
  const subject = `[ChaiQ] ${kindLabel} (${referenceId}) — ${data.organization}`;
  const replyTo = extractReplyEmail(data.contactValue);

  const plainLines = [
    `Reference: ${referenceId}`,
    `Inquiry Type: ${kindLabel}`,
    `Full Name: ${data.fullName}`,
    `Organisation: ${data.organization} (${data.institutionType})`,
    `Role / Title: ${data.roleTitle || 'Not specified'}`,
    `District / Country: ${data.regionCountry}`,
    `Preferred Reply Channel: ${data.contactChannel}`,
    `Contact Detail: ${data.contactValue}`,
    `Focus Area: ${data.focusInterest}`,
    `Consent Confirmed: Yes`,
    '',
    'Operational Context & Goals:',
    data.message,
  ];
  const textBody = plainLines.join('\n');

  const resendApiKey = process.env.RESEND_API_KEY?.trim();
  if (resendApiKey) {
    const htmlRows = [
      ['Reference', referenceId],
      ['Inquiry Type', kindLabel],
      ['Full Name', data.fullName],
      ['Organisation', `${data.organization} (${data.institutionType})`],
      ['Role / Title', data.roleTitle || 'Not specified'],
      ['District / Country', data.regionCountry],
      ['Preferred Channel', data.contactChannel],
      ['Contact Detail', data.contactValue],
      ['Focus Area', data.focusInterest],
    ]
      .map(
        ([label, val]) =>
          `<tr><td style="padding:8px 12px;border-bottom:1px solid #e5e7eb;font-weight:600;color:#1f2937;">${escapeHtml(
            label
          )}</td><td style="padding:8px 12px;border-bottom:1px solid #e5e7eb;color:#111827;">${escapeHtml(
            val
          )}</td></tr>`
      )
      .join('');

    const htmlBody = `
      <div style="font-family:sans-serif;max-width:640px;margin:0 auto;color:#111827;">
        <h2 style="color:#0b1712;margin-bottom:16px;">New ChaiQ ${escapeHtml(kindLabel)}</h2>
        <table style="width:100%;border-collapse:collapse;margin-bottom:20px;">${htmlRows}</table>
        <p style="font-weight:600;margin-bottom:6px;">Operational Context &amp; Goals</p>
        <p style="white-space:pre-wrap;line-height:1.6;color:#1f2937;">${escapeHtml(
          data.message
        )}</p>
      </div>
    `;

    const resendRes = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from:
          process.env.INQUIRY_FROM_EMAIL?.trim() ||
          'ChaiQ Inquiries <onboarding@resend.dev>',
        to: [INQUIRY_RECIPIENT],
        ...(replyTo ? { reply_to: replyTo } : {}),
        subject,
        text: textBody,
        html: htmlBody,
      }),
    });

    if (!resendRes.ok) {
      throw new Error(`Email provider error (${resendRes.status})`);
    }
    return 'resend';
  }

  const relayEndpoint = `https://formsubmit.co/ajax/${encodeURIComponent(
    INQUIRY_RECIPIENT
  )}`;
  const refererUrl = originHeader || process.env.APP_URL || 'https://chaiq-africa.vercel.app';

  const relayRes = await fetch(relayEndpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
      Origin: refererUrl,
      Referer: refererUrl,
    },
    body: JSON.stringify({
      _subject: subject,
      _template: 'table',
      _captcha: 'false',
      ...(replyTo ? { email: replyTo, _replyto: replyTo } : {}),
      reference: referenceId,
      inquiry_type: kindLabel,
      full_name: data.fullName,
      organisation: data.organization,
      organisation_type: data.institutionType,
      role_title: data.roleTitle || 'Not specified',
      region_country: data.regionCountry,
      preferred_channel: data.contactChannel,
      contact_detail: data.contactValue,
      focus_area: data.focusInterest,
      message: data.message,
    }),
  });

  if (!relayRes.ok) {
    throw new Error(`Relay delivery error (${relayRes.status})`);
  }

  return 'relay';
}

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '32kb' }));

  app.post('/api/inquiry', async (req: Request, res: Response) => {
    const body = (req.body || {}) as Record<string, unknown>;

    // Silent honeypot trap
    if (typeof body.websiteTrap === 'string' && body.websiteTrap.trim().length > 0) {
      res.status(200).json({ ok: true, referenceId: 'CQ-REQ-RECEIVED' });
      return;
    }

    const clientIp =
      (typeof req.headers['x-forwarded-for'] === 'string'
        ? req.headers['x-forwarded-for'].split(',')[0].trim()
        : req.ip) || 'unknown';

    if (isRateLimited(clientIp)) {
      res.status(429).json({
        ok: false,
        error: 'Too many requests. Please wait a few minutes before submitting again.',
      });
      return;
    }

    const mode: InquiryPayload['mode'] =
      body.mode === 'demo' ? 'demo' : 'partnership';
    const fullName = sanitizeLine(body.fullName, 80);
    const organization = sanitizeLine(body.organization, 120);
    const institutionType = sanitizeLine(body.institutionType, 80);
    const roleTitle = sanitizeLine(body.roleTitle, 80);
    const regionCountry = sanitizeLine(body.regionCountry, 80);
    const contactChannel: InquiryPayload['contactChannel'] =
      body.contactChannel === 'Work Contact'
        ? 'Work Contact'
        : 'Phone / WhatsApp';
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
      res.status(400).json({
        ok: false,
        error: 'Please complete all required inquiry fields and confirm consent.',
      });
      return;
    }

    const now = Date.now();
    const prefix = mode === 'demo' ? 'CQ-DEMO' : 'CQ-PARTNER';
    const referenceId = `${prefix}-${String(now).slice(-5)}`;

    const originHeader =
      typeof req.headers.origin === 'string'
        ? req.headers.origin
        : typeof req.headers.host === 'string'
          ? `https://${req.headers.host}`
          : '';

    try {
      await dispatchInquiryEmail(
        {
          mode,
          fullName,
          organization,
          institutionType,
          roleTitle,
          regionCountry,
          contactChannel,
          contactValue,
          focusInterest,
          message,
          consentAccepted,
        },
        referenceId,
        originHeader
      );

      res.status(200).json({
        ok: true,
        referenceId,
        mode,
      });
    } catch {
      res.status(502).json({
        ok: false,
        error:
          'Unable to dispatch your inquiry right now. Please try again in a moment.',
      });
    }
  });

  if (!IS_PROD) {
    app.use('/assets', (_req, res, next) => {
      res.setHeader('Cache-Control', 'public, max-age=604800');
      next();
    });
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(
      express.static(distDir, {
        maxAge: '30d',
        setHeaders: (res, filePath) => {
          if (filePath.includes(`${path.sep}assets${path.sep}`)) {
            res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
          }
        },
      })
    );
    app.get('*', (_req: Request, res: Response) => {
      const indexFile = path.join(distDir, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Not found');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`ChaiQ server listening on port ${PORT}`);
  });
}

startServer();
