const RESEND_ENDPOINT = 'https://api.resend.com/emails';
const FROM_EMAIL = 'HealthStrat Website <no-reply@locus-t.com.my>';
const SUBJECT = 'New HealthStrat Website Enquiry';
const CUSTOMER_REPLY_SUBJECT = 'Thank you for contacting HealthStrat';
const DELIVERY_ERROR_MESSAGE = 'There was a problem sending your message. Please try again or email healthstrat.consult@gmail.com directly.';
const CONTACT_EMAIL = 'healthstrat.consult@gmail.com';
const CONTACT_WHATSAPP = '+65 9117 6220';
const CONTACT_WHATSAPP_URL = 'https://wa.me/6591176220';
const FALLBACK_WEBSITE_URL = 'https://healthstrat.com.sg';
const LOGO_URL = 'https://healthstratconsulting.com/assets/img/healthstrat_logo_nav_text.png';
const EMAIL_ICON_URL = 'https://img.icons8.com/ios-glyphs/48/0f766e/new-post.png';
const WHATSAPP_ICON_URL = 'https://img.icons8.com/ios-filled/50/0f766e/whatsapp.png';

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

function escapeAttribute(value) {
  return escapeHtml(value).replace(/`/g, '&#96;');
}

function formatSubmittedDate(value) {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return cleanValue(value);
  }

  return new Intl.DateTimeFormat('en-SG', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
    timeZone: 'Asia/Singapore',
  }).format(date);
}

function buildReference(value) {
  const source = cleanValue(value) || new Date().toISOString();
  let hash = 0;

  for (let index = 0; index < source.length; index += 1) {
    hash = (hash * 31 + source.charCodeAt(index)) >>> 0;
  }

  return `HS-${hash.toString(16).toUpperCase().padStart(8, '0').slice(0, 8)}`;
}

function buildEmailShell({ preheader, eyebrow, date, reference, body }) {
  return `<!doctype html>
<html>
  <body style="margin:0;background:#f8fafc;color:#0f172a;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Arial,sans-serif;">
    <div style="display:none;max-height:0;overflow:hidden;opacity:0;color:transparent;">${escapeHtml(preheader)}</div>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f8fafc;padding:32px 16px;">
      <tr>
        <td align="center">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:640px;background:#ffffff;border:1px solid #e2e8f0;border-radius: 8px;box-shadow:0 1px 2px rgba(15,23,42,0.06);">
            <tr>
              <td style="padding:24px 28px 20px;">
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                  <tr>
                    <td style="vertical-align:middle;">
                      <table role="presentation" cellpadding="0" cellspacing="0">
                        <tr>
                          <td style="vertical-align:middle;">
                            <img src="${LOGO_URL}" width="160" alt="HealthStrat" style="display:block;width:160px;max-width:160px;height:auto;border:0;">
                          </td>
                        </tr>
                        <tr>
                          <td style="padding-top:6px;font-size:12px;color:#64748b;line-height:1.4;">${escapeHtml(eyebrow)}</td>
                        </tr>
                      </table>
                    </td>
                    <td align="right" style="vertical-align:middle;font-size:12px;line-height:1.6;color:#64748b;">
                      <div>Date: ${escapeHtml(date)}</div>
                      <div>Ref: ${escapeHtml(reference)}</div>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>
            <tr>
              <td style="padding:0 28px;">
                <div style="height:1px;background:#e2e8f0;"></div>
              </td>
            </tr>
            ${body}
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;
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
  const submitted = formatSubmittedDate(submission.submitted);
  const reference = buildReference(`${submission.email}${submission.submitted}`);
  const rows = [
    ['Name', submission.name],
    ['Email/Gmail', submission.email],
    ['WhatsApp', submission.whatsapp],
    ['Service Interest', 'General enquiry'],
    ['Message/Contact Us', submission.message],
    ['Page URL', submission.page_url],
    ['Submitted timestamp', submitted],
  ];

  const text = [
    'New Website Enquiry',
    `Reference: ${reference}`,
    'Priority: Medium',
    'Source: HealthStrat Website',
    '',
    ...rows.map(([label, value]) => `${label}: ${cleanValue(value) || '-'}`),
  ].join('\n');
  const htmlRows = rows
    .map(([label, value]) => `<tr>
      <th align="left" valign="top" style="width:38%;padding:12px 14px;border-bottom:1px solid #e2e8f0;background:#f8fafc;font-size:14px;line-height:1.45;color:#0f172a;">${escapeHtml(label)}</th>
      <td style="padding:12px 14px;border-bottom:1px solid #e2e8f0;font-size:14px;line-height:1.45;color:#334155;">${escapeHtml(value) || '-'}</td>
    </tr>`)
    .join('');
  const replySubject = encodeURIComponent('Re: HealthStrat enquiry');
  const replyBody = encodeURIComponent(`Hi ${cleanValue(submission.name)},\n\nThank you for contacting HealthStrat.`);
  const replyHref = `mailto:${encodeURIComponent(submission.email)}?subject=${replySubject}&body=${replyBody}`;

  const body = `
            <tr>
              <td style="padding:24px 28px 28px;">
                <div style="border:1px solid #e2e8f0;border-radius: 8px;background:#f8fafc;padding:14px 18px;text-align:center;font-size:20px;font-weight:700;color:#0f172a;">New Website Enquiry</div>
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-top:14px;border:1px solid #e2e8f0;border-radius: 8px;background:#ffffff;">
                  <tr>
                    <td style="padding:12px 14px;font-size:14px;color:#334155;">
                      <span style="display:inline-block;margin-right:18px;color:#0f172a;font-weight:600;">Priority: <span style="font-weight:400;color:#334155;">Medium</span></span>
                      <span style="display:inline-block;color:#0f172a;font-weight:600;">Source: <span style="font-weight:400;color:#334155;">HealthStrat Website</span></span>
                    </td>
                  </tr>
                </table>
                <h2 style="margin:20px 0 10px;font-size:16px;line-height:1.4;color:#0f766e;">Enquiry Details</h2>
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border:1px solid #e2e8f0;border-radius: 8px;border-collapse:separate;border-spacing:0;overflow:hidden;">${htmlRows}</table>
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-top:18px;border-top:1px solid #e2e8f0;padding-top:16px;">
                  <tr>
                    <td style="padding:0;">
                      <a href="${escapeAttribute(replyHref)}" style="display:block;border:1px solid #0f766e;border-radius: 8px;color:#0f766e;text-decoration:none;text-align:center;font-size:14px;font-weight:700;padding:12px 14px;">Reply to Customer</a>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>`;

  return {
    text,
    html: buildEmailShell({
      preheader: `New HealthStrat enquiry from ${submission.name || submission.email}.`,
      eyebrow: `Internal notification · ${reference}`,
      date: submitted,
      reference,
      body,
    }),
  };
}

function buildCustomerAutoReplyBody(submission) {
  const name = cleanValue(submission.name) || 'there';
  const submitted = formatSubmittedDate(submission.submitted);
  const text = `Hi ${name},

Thank you for your enquiry. We have received your message and will get back to you within 3–5 working days.

Your enquiry details:
Service Interest: General enquiry
Message: ${cleanValue(submission.message) || '-'}
Submitted on: ${submitted || '-'}

Best regards,
HealthStrat Consulting`;
  const websiteHref = cleanValue(submission.page_url) || FALLBACK_WEBSITE_URL;
  const body = `
            <tr>
              <td style="padding:24px 28px 28px;">
                <div style="border:1px solid #e2e8f0;border-radius: 8px;background:#f8fafc;padding:14px 18px;text-align:center;font-size:19px;font-weight:700;color:#0f172a;">Thank you for contacting HealthStrat</div>
                <p style="margin:24px 0 10px;font-size:16px;line-height:1.6;color:#0f172a;font-weight:700;">Hi ${escapeHtml(name)},</p>
                <p style="margin:0 0 18px;font-size:14px;line-height:1.7;color:#334155;">Thank you for getting in touch with HealthStrat. We’ve received your enquiry and our team will review it shortly.</p>
                <div style="border:1px solid #e2e8f0;border-radius: 8px;background:#ffffff;padding:14px 16px;font-size:14px;line-height:1.5;color:#334155;">
                  We aim to respond within <strong style="color:#0f766e;">3–5 working days</strong>.
                </div>
                <h2 style="margin:20px 0 10px;font-size:16px;line-height:1.4;color:#0f766e;">Your enquiry details</h2>
                <div style="border:1px solid #e2e8f0;border-radius: 8px;background:#ffffff;padding:16px 18px;font-size:14px;line-height:1.7;color:#334155;">
                  <div style="margin-bottom:8px;color:#0f172a;">We’ve received the following information from you:</div>
                  <div><strong style="color:#0f172a;">Service Interest:</strong> General enquiry</div>
                  <div><strong style="color:#0f172a;">Message:</strong> ${escapeHtml(submission.message) || '-'}</div>
                  <div><strong style="color:#0f172a;">Submitted on:</strong> ${escapeHtml(submitted) || '-'}</div>
                </div>
                <div style="text-align:center;margin:18px 0 20px;">
                  <a href="${escapeAttribute(websiteHref)}" style="display:inline-block;border:1px solid #0f766e;border-radius: 8px;color:#0f766e;text-decoration:none;text-align:center;font-size:14px;font-weight:700;padding:12px 24px;">Visit HealthStrat Website</a>
                </div>
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-top:1px solid #e2e8f0;padding-top:16px;">
                  <tr>
                    <td width="50%" style="padding:0 14px 0 0;font-size:13px;line-height:1.5;color:#334155;">
                      <table role="presentation" cellpadding="0" cellspacing="0">
                        <tr>
                          <td style="width:34px;height:34px;border:1px solid #cbd5e1;border-radius: 8px;text-align:center;">
                            <img src="${EMAIL_ICON_URL}" width="18" height="18" alt="Email" style="display:inline-block;width:18px;height:18px;border:0;margin-top:8px;">
                          </td>
                          <td style="padding-left:10px;font-size:13px;line-height:1.5;color:#334155;">
                            <div style="font-weight:700;color:#0f172a;margin-bottom:4px;">Email Us</div>
                            <a href="mailto:${CONTACT_EMAIL}" style="color:#334155;text-decoration:none;">${CONTACT_EMAIL}</a>
                          </td>
                        </tr>
                      </table>
                    </td>
                    <td width="50%" style="padding:0 0 0 14px;border-left:1px solid #e2e8f0;font-size:13px;line-height:1.5;color:#334155;">
                      <table role="presentation" cellpadding="0" cellspacing="0">
                        <tr>
                          <td style="width:34px;height:34px;border:1px solid #cbd5e1;border-radius: 8px;text-align:center;">
                            <img src="${WHATSAPP_ICON_URL}" width="18" height="18" alt="WhatsApp" style="display:inline-block;width:18px;height:18px;border:0;margin-top:8px;">
                          </td>
                          <td style="padding-left:10px;font-size:13px;line-height:1.5;color:#334155;">
                            <div style="font-weight:700;color:#0f172a;margin-bottom:4px;">WhatsApp Us</div>
                            <a href="${CONTACT_WHATSAPP_URL}" style="color:#334155;text-decoration:none;">${CONTACT_WHATSAPP}</a>
                          </td>
                        </tr>
                      </table>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>`;
  const html = buildEmailShell({
    preheader: 'We have received your HealthStrat enquiry.',
    eyebrow: 'Enquiry confirmation',
    date: submitted,
    reference: buildReference(`${submission.email}${submission.submitted}`),
    body,
  });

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
    sendCustomerAutoReply({ apiKey, customerEmail: submission.email, submission }),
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

async function sendCustomerAutoReply({ apiKey, customerEmail, submission }) {
  if (!apiKey) {
    return { ok: false, error: 'Missing RESEND_API_KEY.' };
  }

  if (!isValidEmail(customerEmail)) {
    return { ok: false, error: 'Missing or invalid customer email address.' };
  }

  let response;
  try {
    const emailBody = buildCustomerAutoReplyBody(submission);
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
