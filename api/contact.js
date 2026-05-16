const CONTACT_DESTINATION = 'info@polped.com';
const DEFAULT_FROM = 'Polped Website <onboarding@resend.dev>';
const RESEND_ENDPOINT = 'https://api.resend.com/emails';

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

const buildHtml = ({ name, email, phone, solution, message }) => `
  <div style="font-family:Arial,sans-serif;line-height:1.6;color:#0f172a">
    <h1 style="font-size:20px;margin:0 0 16px">New website enquiry</h1>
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

const buildText = ({ name, email, phone, solution, message }) =>
  [
    'New website enquiry from polped.com',
    '',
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

  const resendApiKey = process.env.RESEND_API_KEY;

  if (!resendApiKey) {
    return json(response, 503, {
      code: 'not_configured',
      message: 'Contact delivery is not configured yet.',
    });
  }

  const { name, email, phone = '', solution, message } = request.body || {};

  if (!name || !email || !solution || !message) {
    return json(response, 400, {
      message: 'Missing required fields.',
    });
  }

  const payload = {
    from: process.env.CONTACT_FROM_EMAIL || DEFAULT_FROM,
    to: [process.env.CONTACT_TO_EMAIL || CONTACT_DESTINATION],
    reply_to: email,
    subject: `New website enquiry: ${solution}`,
    html: buildHtml({ name, email, phone, solution, message }),
    text: buildText({ name, email, phone, solution, message }),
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

    if (!resendResponse.ok) {
      const errorText = await resendResponse.text();
      return json(response, 502, {
        message: 'Email delivery failed. Please confirm that CONTACT_FROM_EMAIL belongs to the verified Resend domain and try again.',
        details: errorText,
      });
    }

    return json(response, 200, { ok: true });
  } catch {
    return json(response, 500, {
      message: 'Unexpected error while sending the email.',
    });
  }
}
