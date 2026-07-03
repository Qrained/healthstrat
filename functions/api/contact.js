const RESEND_ENDPOINT = 'https://api.resend.com/emails';
const FROM_EMAIL = 'HealthStrat Website <no-reply@locus-t.com.my>';
const SUBJECT = 'New HealthStrat Website Enquiry';
const CUSTOMER_REPLY_SUBJECT = 'Thank you for contacting HealthStrat';
const DELIVERY_ERROR_MESSAGE = 'There was a problem sending your message. Please try again or email healthstrat.consult@gmail.com directly.';

function jsonResponse(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'content-type': 'application/json; charset=utf-8',
    },
  });
}

function cleanValue(value) {
  return String(value || '').trim();
}

function escapeHtml(value) {
  return cleanValue(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function buildSubmission(fields) {
  return {
    name: fields.name,
    email: fields.email,
    gmail: fields.email,
    whatsapp: fields.whatsapp,
    message: fields.message,
    contact: fields.message,
    page_url: fields.pageUrl,
    submitted: new Date().toISOString(),
  };
}

function buildEmailBody(submission) {
  const rows = [
    ['Name', submission.name],
    ['Email/Gmail', submission.email],
    ['WhatsApp', submission.whatsapp],
    ['Message/Contact Us', submission.message],
    ['Page URL', submission.page_url],
    ['Submitted timestamp', submission.submitted],
  ];

  const text = rows.map(([label, value]) => `${label}: ${cleanValue(value) || '-'}`).join('\n');
  const htmlRows = rows
    .map(([label, value]) => `<tr><th align="left" valign="top">${escapeHtml(label)}</th><td>${escapeHtml(value) || '-'}</td></tr>`)
    .join('');

  return {
    text,
    html: `<table cellpadding="8" cellspacing="0" border="0">${htmlRows}</table>`,
  };
}

function buildCustomerAutoReplyBody(customerName) {
  const name = cleanValue(customerName) || 'there';
  const text = `Hi ${name},

Thank you for your enquiry. We have received your message and will get back to you within 3–5 working days.

Best regards,
HealthStrat Consulting`;
  const html = `<p>Hi ${escapeHtml(name)},</p><p>Thank you for your enquiry. We have received your message and will get back to you within 3–5 working days.</p><p>Best regards,<br>HealthStrat Consulting</p>`;

  return { text, html };
}

function formatDeliveryError(responseText) {
  const cleaned = cleanValue(responseText);
  return cleaned ? cleaned.slice(0, 500) : 'No response body';
}

function parseRecipientEmails(value) {
  return cleanValue(value)
    .split(',')
    .map((email) => email.trim())
    .filter(Boolean);
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanValue(email));
}

async function readFields(request) {
  const contentType = request.headers.get('content-type') || '';
  const body = contentType.includes('application/json')
    ? await request.json()
    : Object.fromEntries(await request.formData());

  return {
    name: cleanValue(body.name),
    email: cleanValue(body.email),
    whatsapp: cleanValue(body.whatsapp),
    message: cleanValue(body.message),
    pageUrl: cleanValue(body.page_url || body.pageUrl),
  };
}

function validateFields(fields) {
  if (!fields.name || !fields.email || !fields.whatsapp || !fields.message) {
    return 'Please complete all required fields.';
  }

  if (!isValidEmail(fields.email)) {
    return 'Please enter a valid email address.';
  }

  return '';
}

export async function onRequestPost({ request, env }) {
  const apiKey = env.RESEND_API_KEY;
  const toEmails = parseRecipientEmails(env.RESEND_TO_EMAILS || env.RESEND_TO_EMAIL);
  const sheetWebhookUrl = env.GOOGLE_SHEET_WEBHOOK_URL;

  let fields;
  try {
    fields = await readFields(request);
  } catch (error) {
    return jsonResponse({ ok: false, message: 'Please submit the form again.' }, 400);
  }

  const validationError = validateFields(fields);
  if (validationError) {
    return jsonResponse({ ok: false, message: validationError }, 400);
  }

  const submission = buildSubmission(fields);
  const [internalEmailResult, sheetResult, autoReplyResult] = await Promise.all([
    sendResendEmail({ apiKey, toEmails, submission }),
    sendGoogleSheetWebhook({ sheetWebhookUrl, submission }),
    sendCustomerAutoReply({ apiKey, customerEmail: submission.email, customerName: submission.name }),
  ]);

  if (!internalEmailResult.ok) {
    console.error('[contact] Resend email delivery failed:', internalEmailResult.error);
  }

  if (!sheetResult.ok) {
    console.error('[contact] Google Sheet webhook delivery failed:', sheetResult.error);
  }

  if (!autoReplyResult.ok) {
    console.error('[contact] Customer auto-reply delivery failed:', autoReplyResult.error);
  }

  if (!internalEmailResult.ok && !sheetResult.ok) {
    return jsonResponse({ ok: false, message: DELIVERY_ERROR_MESSAGE }, 502);
  }

  return jsonResponse({ ok: true });
}

async function sendResendEmail({ apiKey, toEmails, submission }) {
  if (!apiKey || !toEmails.length) {
    return { ok: false, error: 'Missing RESEND_API_KEY or RESEND_TO_EMAILS/RESEND_TO_EMAIL.' };
  }

  let response;
  try {
    const emailBody = buildEmailBody(submission);
    response = await fetch(RESEND_ENDPOINT, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: FROM_EMAIL,
        to: toEmails,
        reply_to: submission.email,
        subject: SUBJECT,
        text: emailBody.text,
        html: emailBody.html,
      }),
    });
  } catch (error) {
    return { ok: false, error: error?.message || 'Resend request failed.' };
  }

  if (!response.ok) {
    return {
      ok: false,
      error: `Resend returned ${response.status}: ${formatDeliveryError(await response.text())}`,
    };
  }

  return { ok: true };
}

async function sendCustomerAutoReply({ apiKey, customerEmail, customerName }) {
  if (!apiKey) {
    return { ok: false, error: 'Missing RESEND_API_KEY.' };
  }

  if (!isValidEmail(customerEmail)) {
    return { ok: false, error: 'Missing or invalid customer email address.' };
  }

  let response;
  try {
    const emailBody = buildCustomerAutoReplyBody(customerName);
    response = await fetch(RESEND_ENDPOINT, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: FROM_EMAIL,
        to: customerEmail,
        subject: CUSTOMER_REPLY_SUBJECT,
        text: emailBody.text,
        html: emailBody.html,
      }),
    });
  } catch (error) {
    return { ok: false, error: error?.message || 'Customer auto-reply request failed.' };
  }

  if (!response.ok) {
    return {
      ok: false,
      error: `Customer auto-reply returned ${response.status}: ${formatDeliveryError(await response.text())}`,
    };
  }

  return { ok: true };
}

async function sendGoogleSheetWebhook({ sheetWebhookUrl, submission }) {
  if (!sheetWebhookUrl) {
    return { ok: false, error: 'Missing GOOGLE_SHEET_WEBHOOK_URL.' };
  }

  let response;
  try {
    const body = new URLSearchParams(submission);
    response = await fetch(sheetWebhookUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8',
      },
      body,
    });
  } catch (error) {
    return { ok: false, error: error?.message || 'Google Sheet webhook request failed.' };
  }

  if (!response.ok) {
    return {
      ok: false,
      error: `Google Sheet webhook returned ${response.status}: ${formatDeliveryError(await response.text())}`,
    };
  }

  return { ok: true };
}

export async function onRequestOptions() {
  return new Response(null, { status: 204 });
}
