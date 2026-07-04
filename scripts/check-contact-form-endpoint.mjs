import assert from 'node:assert/strict';
import fs from 'node:fs';

const contactHtml = fs.readFileSync('contact.html', 'utf-8');
const mainJs = fs.readFileSync('public/assets/js/main.js', 'utf-8');
const styleCss = fs.readFileSync('public/assets/css/style.css', 'utf-8');
assert.ok(fs.existsSync('functions/api/contact.js'), 'Contact API function should exist at functions/api/contact.js');
assert.ok(fs.existsSync('thank-you.html'), 'Contact flow should include a dedicated thank-you page');
const contactFunction = fs.readFileSync('functions/api/contact.js', 'utf-8');
const thankYouHtml = fs.readFileSync('thank-you.html', 'utf-8');
const gitignore = fs.readFileSync('.gitignore', 'utf-8');
const packageJson = JSON.parse(fs.readFileSync('package.json', 'utf-8'));

assert.match(
  contactHtml,
  /<form[^>]+id="cs_form"[^>]+action="\/api\/contact"[^>]+method="POST"/,
  'Contact form should submit to the first-party contact API route',
);

assert.doesNotMatch(
  contactHtml,
  /script\.google\.com\/macros|api\.web3forms\.com|name="access_key"|name="from_name"/,
  'Contact form should not include Google Apps Script or Web3Forms configuration',
);

assert.doesNotMatch(
  `${contactHtml}\n${mainJs}`,
  /RESEND_API_KEY|re_[A-Za-z0-9_-]+/,
  'Frontend files should not expose Resend environment variables or API keys',
);

assert.match(
  contactHtml,
  /name="name"[\s\S]*name="email"[\s\S]*name="whatsapp"[\s\S]*name="message"/,
  'Contact form should collect name, email, whatsapp, and message fields',
);

assert.doesNotMatch(contactHtml, /name="full-name"/, 'Contact form should submit the name field as "name"');

assert.match(
  contactHtml,
  /id="cs_result"[^>]+aria-live="polite"/,
  'Contact form should provide an accessible status area for submission feedback',
);

assert.doesNotMatch(
  contactHtml,
  /<form[^>]+id="cs_form"[^>]+action="mailto:/,
  'Contact form should not use mailto because it depends on the visitor email client',
);

assert.match(
  mainJs,
  /function contactFormInit\(\)/,
  'Contact form should have JavaScript submission handling',
);

assert.match(
  mainJs,
  /fetch\(\$form\.attr\('action'\), \{[\s\S]*method: 'POST'/,
  'Contact form should submit asynchronously to its configured endpoint',
);

assert.match(
  mainJs,
  /var formData = new FormData\(\$form\[0\]\);[\s\S]*formData\.set\('page_url', window\.location\.href\);[\s\S]*body: formData/,
  'Contact form should submit FormData including page_url',
);

assert.doesNotMatch(
  mainJs,
  /mode: 'no-cors'/,
  'Contact form should not use no-cors with the first-party API route',
);

assert.match(
  mainJs,
  /response\.json\(\)|Accept: 'application\/json'/,
  'Contact form should read the first-party API response for success and errors',
);

assert.match(
  mainJs,
  /Thank you\. Your message has been sent and HealthStrat will get back to you soon\./,
  'Contact form should show a success message after submission',
);

assert.match(
  mainJs,
  /URLSearchParams[\s\S]*name[\s\S]*email[\s\S]*whatsapp[\s\S]*message[\s\S]*window\.location\.assign\('thank-you\.html\?'/,
  'Contact form should redirect successful submissions to the thank-you page with the submitted summary',
);

assert.match(
  mainJs,
  /There was a problem sending your message\. Please try again or email healthstrat\.consult@gmail\.com directly\./,
  'Contact form should show an actionable error message after failed submission',
);

assert.match(
  styleCss,
  /#cs_result[\s\S]*?\.cs_form_result_success[\s\S]*?\.cs_form_result_error/,
  'Contact form status messages should have success and error styles',
);

assert.match(
  contactFunction,
  /export async function onRequestPost\(/,
  'Cloudflare Pages Function should expose a POST handler',
);

assert.match(
  contactFunction,
  /RESEND_API_KEY[\s\S]*RESEND_TO_EMAIL/,
  'Contact API should read Resend configuration from environment variables',
);

assert.match(
  contactFunction,
  /RESEND_TO_EMAILS \|\| env\.RESEND_TO_EMAIL/,
  'Contact API should prefer RESEND_TO_EMAILS and fall back to RESEND_TO_EMAIL',
);

assert.match(
  contactFunction,
  /function parseRecipientEmails\([^)]*\)[\s\S]*\.split\(','\)[\s\S]*\.map\(\(email\) => email\.trim\(\)\)[\s\S]*\.filter\(Boolean\)/,
  'Contact API should split comma-separated recipient emails and trim spaces',
);

assert.match(
  contactFunction,
  /to: toEmails/,
  'Contact API should send one Resend email to all parsed recipients',
);

assert.doesNotMatch(
  contactFunction,
  /cc:|bcc:/,
  'Contact API should not CC or BCC the customer on internal enquiry emails',
);

assert.match(
  contactFunction,
  /GOOGLE_SHEET_WEBHOOK_URL/,
  'Contact API should read the Google Sheet webhook URL from environment variables',
);

assert.match(
  contactFunction,
  /https:\/\/api\.resend\.com\/emails/,
  'Contact API should send email through Resend',
);

assert.match(
  contactFunction,
  /HealthStrat <no-reply@locus-t\.com\.my>/,
  'Contact API should use the verified Resend sender',
);

assert.match(
  contactFunction,
  /New HealthStrat Website Enquiry/,
  'Contact API should use the required email subject',
);

assert.match(
  contactFunction,
  /Thank you for contacting HealthStrat/,
  'Contact API should use the required customer auto-reply subject',
);

assert.match(
  contactFunction,
  /Thank you for your enquiry\.[\s\S]*3–5 working days[\s\S]*Best regards,[\s\S]*HealthStrat Consulting/,
  'Contact API should include the required customer auto-reply message',
);

for (const expected of [
  'HealthStrat',
  'LOGO_URL',
  'healthstrat_logo_nav_text.png',
  'padding-top:6px',
  'New Website Enquiry',
  'Priority',
  'Source: HealthStrat Website',
  'Service Interest',
  'Reply to Customer',
  'border-radius: 8px',
]) {
  assert.match(contactFunction, new RegExp(expected.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')), `Internal enquiry email should include shadcn-style layout content: ${expected}`);
}

assert.doesNotMatch(
  contactFunction,
  /View Submission/,
  'Internal enquiry email should not include the View Submission action',
);

for (const expected of [
  'Thank you for contacting HealthStrat',
  'LOGO_URL',
  'healthstrat_logo_nav_text.png',
  'padding-top:6px',
  '3–5 working days',
  'Your enquiry details',
  'Visit HealthStrat Website',
  'Email Us',
  'WhatsApp Us',
  'border-radius: 8px',
]) {
  assert.match(contactFunction, new RegExp(expected.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')), `Customer auto-reply should include shadcn-style layout content: ${expected}`);
}

assert.doesNotMatch(
  contactFunction,
  /EMAIL_ICON_URL|WHATSAPP_ICON_URL|EMAIL_ICON_CID|WHATSAPP_ICON_CID|EMAIL_ICON_BASE64|WHATSAPP_ICON_BASE64|cid:|healthstrat-email-icon\.png|whatsapp-logo-vecteezy\.png|freeiconspng\.com|vecteezy\.com|&#9993;|&#9742;|aria-label="Email"|aria-label="WhatsApp"|>MAIL<\/div>|>WA<\/div>/,
  'Customer auto-reply footer should not include contact icons, remote images, attachments, or emoji-rendered icon fallbacks',
);

assert.doesNotMatch(
  contactFunction,
  /attachments: emailBody\.attachments/,
  'Customer auto-reply should not send icon attachments that Gmail displays below the email',
);

assert.match(
  contactFunction,
  /sendCustomerAutoReply\(\{ apiKey, customerEmail: submission\.email, submission \}\)/,
  'Contact API should send a separate customer auto-reply to the submitted email address',
);

assert.match(
  contactFunction,
  /isValidEmail\(customerEmail\)/,
  'Contact API should validate the submitted customer email before sending the auto-reply',
);

for (const label of ['Name', 'Email/Gmail', 'WhatsApp', 'Message/Contact Us', 'Page URL', 'Submitted timestamp']) {
  assert.match(contactFunction, new RegExp(label.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')), `Email body should include ${label}`);
}

for (const field of ['name', 'email', 'gmail', 'whatsapp', 'message', 'contact', 'page_url', 'submitted']) {
  assert.match(contactFunction, new RegExp(`${field}:`), `Google Sheet payload should include ${field}`);
}

assert.match(
  contactFunction,
  /sendGoogleSheetWebhook[\s\S]*URLSearchParams/,
  'Contact API should send form-compatible data to the Google Sheet webhook',
);

assert.match(
  contactFunction,
  /console\.error\('\[contact\] Google Sheet webhook delivery failed:'[\s\S]*sheetResult\.error/,
  'Contact API should clearly log Google Sheet delivery failures',
);

assert.match(
  contactFunction,
  /console\.error\('\[contact\] Customer auto-reply delivery failed:'[\s\S]*autoReplyResult\.error/,
  'Contact API should clearly log customer auto-reply failures',
);

assert.match(
  contactFunction,
  /if \(!internalEmailResult\.ok && !sheetResult\.ok\)[\s\S]*DELIVERY_ERROR_MESSAGE/,
  'Contact API should only return the contact delivery error when both internal email and Google Sheet delivery attempts fail',
);

assert.match(
  gitignore,
  /^\.dev\.vars$/m,
  'Local Cloudflare secret file .dev.vars should be ignored',
);

assert.match(
  packageJson.scripts.dev,
  /wrangler pages dev dist[\s\S]*--show-interactive-dev-session=false/,
  'Local dev should use Cloudflare Pages runtime without the interactive Wrangler session so /api/contact works locally and in hosting',
);

assert.match(
  packageJson.scripts['cf:preview'],
  /npm run build && wrangler pages dev dist[\s\S]*--show-interactive-dev-session=false/,
  'Cloudflare preview should build first and run the same non-interactive Pages Function runtime as hosting',
);

assert.match(
  thankYouHtml,
  /<body[^>]+class="[^"]*cs_healthstrat_thank_you_page/,
  'Thank-you page should have a dedicated page class for scoped styling',
);

for (const expected of [
  'cs_site_header cs_style_1 cs_primary_color cs_sticky_header cs_white_bg',
  'cs_header_search_form',
  'cs_header_search_field',
  'cs_header_submit_btn',
  'cs_hamburger_info_btn',
  'menu-item-has-children cs_mega_menu cs_services_mega_menu',
  'Health Care Strategy &amp; Transformation',
  'Clinical Governance &amp; Quality',
  'Nursing &amp; Workforce Development',
  'Innovation &amp; Design Thinking',
  'Education &amp; Training',
  'cs_gray_bg',
  'cs_footer cs_primary_bg cs_ternary_color',
  'assets/img/healthstrat_logo_nav_text.png',
  'Thank you for contacting HealthStrat',
  "We've received your enquiry and our team will review it shortly.",
  'id="thank-you-ref">HS-',
  'id="thank-you-submitted">',
  'What happens next',
  'Enquiry received',
  'Team review',
  'Reply within 3-5 working days',
  'Your enquiry summary',
  'id="thank-you-name"',
  'id="thank-you-email"',
  'id="thank-you-whatsapp"',
  'id="thank-you-message"',
  'Back to Website',
  'Submit Another Enquiry',
  'healthstrat.consult@gmail.com',
  '+65 9117 6220',
  'assets/img/healthstrat-email-icon.png',
  'https://www.freeiconspng.com/uploads/email-icon--endless-icons-20.png',
  'https://static.vecteezy.com/system/resources/thumbnails/018/930/564/small/whatsapp-logo-whatsapp-icon-whatsapp-transparent-free-png.png',
]) {
  assert.match(thankYouHtml, new RegExp(expected.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')), `Thank-you page should include wireframe content: ${expected}`);
}

assert.match(
  thankYouHtml,
  /new URLSearchParams\(window\.location\.search\)[\s\S]*thank-you-name[\s\S]*thank-you-email[\s\S]*thank-you-whatsapp[\s\S]*thank-you-message/,
  'Thank-you page should hydrate the enquiry summary from the redirect query string',
);

assert.match(
  thankYouHtml,
  /if \(!params\.get\('email'\) && !params\.get\('message'\)\)[\s\S]*window\.location\.replace\('contact\.html'\)/,
  'Thank-you page should redirect direct visitors back to the contact form when no submission data is present',
);
