/**
 * PT Tradevance Global Resources — Google Sheets + Auto-Email Webhook
 *
 * Cara Pasang (100% Gratis, ~2 menit):
 * 1. Buka Google Sheets baru (login dengan info@tradevance.id atau akun Google Anda).
 * 2. Beri nama spreadsheet: "Tradevance — B2B Trade Inquiries".
 * 3. Klik menu: Extensions -> Apps Script.
 * 4. Hapus semua kode bawaan, lalu tempel (paste) seluruh isi file ini.
 * 5. Klik tombol Deploy -> New deployment -> pilih Type: "Web app":
 *    - Description: Tradevance Inquiry Webhook
 *    - Execute as: Me (akun pemilik sheet)
 *    - Who has access: Anyone
 * 6. Klik Deploy, izinkan akses (Authorize), lalu salin Web App URL (https://script.google.com/macros/s/.../exec).
 * 7. Masukkan URL tersebut ke GitHub Repository Secret / Variable:
 *    NEXT_PUBLIC_SHEETS_WEBHOOK_URL
 */

const SHEET_NAME = 'Inquiries';
const NOTIFY_EMAIL = 'info@tradevance.id';

const HEADERS = [
  'Timestamp (WIB)',
  'Reference ID',
  'Status',
  'Role',
  'Full Name',
  'Company',
  'Email',
  'Phone / WhatsApp',
  'Country',
  'Division',
  'Product / Spec',
  'Est. Volume',
  'Incoterms',
  'Destination / Port',
  'Payment Expectation',
  'Message',
  'Language',
  'Source',
];

function getOrCreateSheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
  }
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    const headerRange = sheet.getRange(1, 1, 1, HEADERS.length);
    headerRange.setFontWeight('bold');
    headerRange.setBackground('#0D0F14');
    headerRange.setFontColor('#E5B84B');
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function formatTimestampWib_(dateObj) {
  return Utilities.formatDate(dateObj, 'Asia/Jakarta', "yyyy-MM-dd HH:mm:ss 'WIB'");
}

function safeCell_(val) {
  const s = String(val == null ? '' : val).trim();
  // Cegah formula injection di Google Sheets / Excel
  if (/^[=+\-@\t\r]/.test(s)) {
    return "'" + s;
  }
  return s;
}

function doPost(e) {
  try {
    const raw = (e && e.postData && e.postData.contents) ? e.postData.contents : '{}';
    const data = JSON.parse(raw);

    if (!data.referenceId || !data.email || !data.company) {
      return ContentService.createTextOutput(
        JSON.stringify({ ok: false, error: 'Missing required fields' })
      ).setMimeType(ContentService.MimeType.JSON);
    }

    const timestampWib = formatTimestampWib_(new Date());
    const sheet = getOrCreateSheet_();
    const row = [
      timestampWib,
      safeCell_(data.referenceId),
      'new',
      safeCell_(data.role),
      safeCell_(data.fullName),
      safeCell_(data.company),
      safeCell_(data.email),
      safeCell_(data.phone),
      safeCell_(data.country),
      safeCell_(data.division),
      safeCell_(data.productSpec),
      safeCell_(data.volume),
      safeCell_(data.incoterms),
      safeCell_(data.destination),
      safeCell_(data.paymentTerm),
      safeCell_(data.message),
      safeCell_(data.lang || 'en'),
      'tradevanc.com',
    ];
    sheet.appendRow(row);

    // Kirim email notifikasi otomatis ke info@tradevance.id
    const subject = `[${data.referenceId}] New Trade Inquiry — ${data.company} (${data.division || 'General'})`;
    const body = [
      `PT TRADEVANCE GLOBAL RESOURCES — NEW B2B INQUIRY`,
      `================================================`,
      `Reference ID   : ${data.referenceId}`,
      `Date & Time    : ${timestampWib}`,
      `Type / Role    : ${data.role}`,
      `Name           : ${data.fullName}`,
      `Company        : ${data.company}`,
      `Country        : ${data.country}`,
      `Email          : ${data.email}`,
      `Phone / WA     : ${data.phone}`,
      `Division       : ${data.division || '-'}`,
      `Product / Spec : ${data.productSpec || '-'}`,
      `Est. Volume    : ${data.volume || '-'}`,
      `Incoterms      : ${data.incoterms || '-'}`,
      `Port / Dest.   : ${data.destination || '-'}`,
      `Payment Term   : ${data.paymentTerm || '-'}`,
      `------------------------------------------------`,
      `Message:`,
      String(data.message || ''),
      `------------------------------------------------`,
      `Manage in Admin CRM: https://tradevance.web.app/admin/`,
      `Google Sheet Row Added Automatically.`,
    ].join('\n');

    MailApp.sendEmail({
      to: NOTIFY_EMAIL,
      replyTo: String(data.email || ''),
      subject: subject,
      body: body,
    });

    return ContentService.createTextOutput(
      JSON.stringify({ ok: true, referenceId: data.referenceId })
    ).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(
      JSON.stringify({ ok: false, error: String(err) })
    ).setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet() {
  return ContentService.createTextOutput(
    JSON.stringify({ ok: true, service: 'Tradevance Inquiry Webhook' })
  ).setMimeType(ContentService.MimeType.JSON);
}
