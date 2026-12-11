import { Resend } from 'resend';
import {
  CONTACT_CC_EMAIL,
  CONTACT_TO_EMAIL,
  RESEND_API_KEY,
  RESEND_FROM_EMAIL,
} from 'astro:env/server';

export const prerender = false;

const emailPattern = /^[A-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[A-Z0-9](?:[A-Z0-9-]{0,61}[A-Z0-9])?(?:\.[A-Z0-9](?:[A-Z0-9-]{0,61}[A-Z0-9])?)+$/i;
const allowedCategories = new Set(['Landmarks', 'Festivals', 'Transportation', 'Accessibility', 'General Feedback']);
const rateWindowMs = 15 * 60 * 1000;
const maximumRequestsPerWindow = 10;
const requestCounts = new Map();

function redirectTo(path) {
  return new Response(null, {
    status: 303,
    headers: {
      Location: path,
      'Cache-Control': 'no-store',
    },
  });
}

function getField(formData, name) {
  const value = formData.get(name);
  return typeof value === 'string' ? value : '';
}

function cleanSingleLine(value) {
  return value.normalize('NFC').replace(/[\u0000-\u001F\u007F]/g, ' ').replace(/\s+/g, ' ').trim();
}

function cleanMessage(value) {
  return value.normalize('NFC').replace(/\r\n?/g, '\n').replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').trim();
}

function isValidEmail(value) {
  return value.length <= 254 && emailPattern.test(value);
}

function isRateLimited(address) {
  const now = Date.now();
  for (const [key, entry] of requestCounts) {
    if (entry.resetAt <= now) requestCounts.delete(key);
  }

  const current = requestCounts.get(address);
  if (current && current.count >= maximumRequestsPerWindow) return true;

  if (current) {
    current.count += 1;
    return false;
  }

  if (requestCounts.size >= 1_000) return true;
  requestCounts.set(address, { count: 1, resetAt: now + rateWindowMs });
  return false;
}

export async function POST({ request, clientAddress }) {
  try {
    const bodyLength = Number(request.headers.get('content-length'));
    if (Number.isFinite(bodyLength) && bodyLength > 24_000) {
      return redirectTo('/error');
    }

    const formData = await request.formData();
    if (getField(formData, 'website').trim()) {
      return redirectTo('/thanks');
    }

    const name = cleanSingleLine(getField(formData, 'name'));
    const email = getField(formData, 'email').trim();
    const rawSubject = getField(formData, 'subject');
    const subject = cleanSingleLine(rawSubject);
    const rawCategory = getField(formData, 'category').trim();
    const message = cleanMessage(getField(formData, 'message'));

    if (
      name.length < 2 ||
      name.length > 100 ||
      !isValidEmail(email) ||
      /[\r\n]/.test(rawSubject) ||
      subject.length > 120 ||
      (rawCategory && !allowedCategories.has(rawCategory)) ||
      message.length === 0 ||
      message.length > 2_000
    ) {
      return redirectTo('/error');
    }

    if (isRateLimited(clientAddress || 'unknown')) {
      return redirectTo('/error');
    }

    const toEmail = CONTACT_TO_EMAIL?.trim();
    const ccEmail = CONTACT_CC_EMAIL?.trim();
    const fromEmail = RESEND_FROM_EMAIL?.trim();

    if (
      !RESEND_API_KEY ||
      !toEmail ||
      !isValidEmail(toEmail) ||
      !ccEmail ||
      !isValidEmail(ccEmail) ||
      !fromEmail ||
      !isValidEmail(fromEmail)
    ) {
      console.error('[contact] Email delivery is not configured.');
      return redirectTo('/error');
    }

    const text = [
      'New message from the Cebu Heritage Guide contact form',
      '',
      `Name: ${name}`,
      `Email: ${email}`,
      `Subject: ${subject || '(not provided)'}`,
      `Category: ${rawCategory || '(not provided)'}`,
      '',
      'Message:',
      message,
    ].join('\n');

    const resend = new Resend(RESEND_API_KEY);
    const { data, error } = await resend.emails.send({
      from: fromEmail,
      to: toEmail,
      cc: ccEmail,
      replyTo: email,
      subject: 'New message from the Cebu Heritage Guide',
      text,
    });

    if (error || !data?.id) {
      console.error('[contact] Resend did not accept the contact message.');
      return redirectTo('/error');
    }

    return redirectTo('/thanks');
  } catch (error) {
    console.error(
      '[contact] Unexpected contact submission failure.',
      error instanceof Error ? error.name : 'Unknown error',
    );
    return redirectTo('/error');
  }
}
