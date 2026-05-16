const json = (response, statusCode, body) => {
  response.status(statusCode).setHeader('Content-Type', 'application/json');
  response.setHeader('Cache-Control', 'no-store');
  response.send(JSON.stringify(body));
};

export default async function handler(request, response) {
  if (request.method !== 'GET') {
    response.setHeader('Allow', 'GET');
    return json(response, 405, { message: 'Method not allowed' });
  }

  return json(response, 200, {
    ok: true,
    vercelEnv: process.env.VERCEL_ENV || null,
    hasResendApiKey: Boolean(process.env.RESEND_API_KEY),
    hasContactFromEmail: Boolean(process.env.CONTACT_FROM_EMAIL),
    hasContactToEmail: Boolean(process.env.CONTACT_TO_EMAIL),
  });
}
