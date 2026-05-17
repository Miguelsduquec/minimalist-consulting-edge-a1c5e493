const CONTACT_DESTINATION = 'info@polped.com';
const DEFAULT_FROM = 'Polped Website <onboarding@resend.dev>';
const RESEND_ENDPOINT = 'https://api.resend.com/emails';
const MAX_SUBMISSIONS_PER_WINDOW = 5;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const ALLOWED_ORIGINS = new Set([
  'https://www.polped.com',
  'https://polped.com',
  'http://localhost:8080',
  'http://127.0.0.1:8080',
]);
const submissionStore = globalThis.__polpedContactSubmissionStore ?? new Map();

if (!globalThis.__polpedContactSubmissionStore) {
  globalThis.__polpedContactSubmissionStore = submissionStore;
}

const escapeHtml = (value) =>
  value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

const json = (response, statusCode, body) => {
  response.status(statusCode).setHeader('Content-Type', 'application/json');
  response.setHeader('Cache-Control', 'no-store');
  response.send(JSON.stringify(body));
};

const getHeader = (request, headerName) => {
  const header = request.headers?.[headerName];
  return Array.isArray(header) ? header[0] : header;
};

const normalizeTextField = (value, maxLength) => {
  if (typeof value !== 'string') {
    return '';
  }

  return value.trim().slice(0, maxLength);
};

const normalizeMessage = (value) => {
  if (typeof value !== 'string') {
    return '';
  }

  return value.trim().slice(0, 3000);
};

const generateSubmissionReference = () =>
  `POL-${Date.now().toString(36).toUpperCase()}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`;

const getClientFingerprint = (request) => {
  const forwardedFor = getHeader(request, 'x-forwarded-for') || 'unknown-ip';
  const userAgent = getHeader(request, 'user-agent') || 'unknown-agent';
  const ip = forwardedFor.split(',')[0].trim();

  return `${ip}:${userAgent}`;
};

const isRateLimited = (request) => {
  const fingerprint = getClientFingerprint(request);
  const now = Date.now();
  const recentAttempts =
    submissionStore.get(fingerprint)?.filter((timestamp) => now - timestamp < RATE_LIMIT_WINDOW_MS) ?? [];

  submissionStore.set(fingerprint, recentAttempts);

  if (recentAttempts.length >= MAX_SUBMISSIONS_PER_WINDOW) {
    return true;
  }

  recentAttempts.push(now);
  submissionStore.set(fingerprint, recentAttempts);
  return false;
};

const buildHtml = ({ submissionReference, name, email, phone, solution, message }) => `
  <div style="font-family:Arial,sans-serif;line-height:1.6;color:#0f172a">
    <h1 style="font-size:20px;margin:0 0 16px">New website enquiry</h1>
    <p style="margin:0 0 8px"><strong>Reference:</strong> ${escapeHtml(submissionReference)}</p>
    <p style="margin:0 0 12px">A new contact form submission was received from polped.com.</p>
    <table style="border-collapse:collapse;width:100%;max-width:680px">
      <tbody>
        <tr>
          <td style="padding:8px 0;font-weight:700;width:140px">Name</td>
          <td style="padding:8px 0">${escapeHtml(name)}</td>
        </tr>
        <tr>
          <td style="padding:8px 0;font-weight:700">Email</td>
          <td style="padding:8px 0">${escapeHtml(email)}</td>
        </tr>
        <tr>
          <td style="padding:8px 0;font-weight:700">Phone</td>
          <td style="padding:8px 0">${escapeHtml(phone || 'Not provided')}</td>
        </tr>
        <tr>
          <td style="padding:8px 0;font-weight:700">Solution</td>
          <td style="padding:8px 0">${escapeHtml(solution)}</td>
        </tr>
        <tr>
          <td style="padding:8px 0;font-weight:700;vertical-align:top">Message</td>
          <td style="padding:8px 0;white-space:pre-wrap">${escapeHtml(message)}</td>
        </tr>
      </tbody>
    </table>
  </div>
`;

const buildText = ({ submissionReference, name, email, phone, solution, message }) =>
  [
    'New website enquiry from polped.com',
    '',
    `Reference: ${submissionReference}`,
    `Name: ${name}`,
    `Email: ${email}`,
    `Phone: ${phone || 'Not provided'}`,
    `Solution: ${solution}`,
    '',
    'Message:',
    message,
  ].join('\n');

export default async function handler(request, response) {
  if (request.method !== 'POST') {
    response.setHeader('Allow', 'POST');
    return json(response, 405, { message: 'Method not allowed' });
  }

  const origin = getHeader(request, 'origin');
  if (origin && !ALLOWED_ORIGINS.has(origin)) {
    return json(response, 403, { message: 'Origin not allowed.' });
  }

  const resendApiKey = process.env.RESEND_API_KEY;

  if (!resendApiKey) {
    return json(response, 503, {
      code: 'not_configured',
      message: 'Contact delivery is not configured yet.',
    });
  }

  const {
    name: rawName,
    email: rawEmail,
    phone: rawPhone = '',
    solution: rawSolution,
    message: rawMessage,
    companyWebsite: rawCompanyWebsite = '',
    referralCode: rawReferralCode = '',
  } = request.body || {};

  const antiSpamValue =
    normalizeTextField(rawCompanyWebsite, 200) || normalizeTextField(rawReferralCode, 200);

  if (antiSpamValue) {
    console.warn(
      JSON.stringify({
        scope: 'contact_form_delivery',
        status: 'honeypot_triggered',
        origin: origin || null,
      }),
    );

    return json(response, 400, {
      message: 'We could not validate your request. Please refresh the page and try again.',
    });
  }

  const name = normalizeTextField(rawName, 120);
  const email = normalizeTextField(rawEmail, 160).toLowerCase();
  const phone = normalizeTextField(rawPhone, 40);
  const solution = normalizeTextField(rawSolution, 120);
  const message = normalizeMessage(rawMessage);

  if (!name || !email || !solution || !message) {
    return json(response, 400, {
      message: 'Missing required fields.',
    });
  }

  if (name.length < 2) {
    return json(response, 400, { message: 'Name is too short.' });
  }

  if (!EMAIL_PATTERN.test(email)) {
    return json(response, 400, { message: 'Please enter a valid email address.' });
  }

  if (message.length < 10) {
    return json(response, 400, { message: 'Please provide a more detailed message.' });
  }

  if (isRateLimited(request)) {
    console.warn(
      JSON.stringify({
        scope: 'contact_form_delivery',
        status: 'rate_limited',
        origin: origin || null,
      }),
    );

    return json(response, 429, {
      message: 'Too many contact submissions in a short period. Please try again in a few minutes.',
    });
  }

  const submissionReference = generateSubmissionReference();

  const payload = {
    from: process.env.CONTACT_FROM_EMAIL || DEFAULT_FROM,
    to: [process.env.CONTACT_TO_EMAIL || CONTACT_DESTINATION],
    reply_to: email,
    subject: `New website enquiry [${submissionReference}]: ${solution}`,
    html: buildHtml({ submissionReference, name, email, phone, solution, message }),
    text: buildText({ submissionReference, name, email, phone, solution, message }),
    tags: [
      { name: 'source', value: 'contact_form' },
      { name: 'site', value: 'polped' },
    ],
  };

  try {
    const resendResponse = await fetch(RESEND_ENDPOINT, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });

    const resendBody = await resendResponse.text();

    if (!resendResponse.ok) {
      console.error(
        JSON.stringify({
          scope: 'contact_form_delivery',
          status: 'resend_rejected',
          resendStatus: resendResponse.status,
          responseBody: resendBody,
          to: payload.to,
          from: payload.from,
          subject: payload.subject,
          submissionReference,
        }),
      );

      return json(response, 502, {
        message: 'Email delivery failed. Please confirm that CONTACT_FROM_EMAIL belongs to the verified Resend domain and try again.',
        details: resendBody,
      });
    }

    let resendResult = null;

    try {
      resendResult = resendBody ? JSON.parse(resendBody) : null;
    } catch {
      resendResult = null;
    }

    console.log(
      JSON.stringify({
        scope: 'contact_form_delivery',
        status: 'accepted',
        resendEmailId: resendResult?.id ?? null,
        to: payload.to,
        from: payload.from,
        subject: payload.subject,
        submissionReference,
      }),
    );

    return json(response, 200, { ok: true, submissionReference });
  } catch {
    console.error(
      JSON.stringify({
        scope: 'contact_form_delivery',
        status: 'unexpected_error',
        to: payload.to,
        from: payload.from,
        subject: payload.subject,
        submissionReference,
      }),
    );

    return json(response, 500, {
      message: 'Unexpected error while sending the email.',
    });
  }
}
