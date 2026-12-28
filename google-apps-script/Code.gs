/**
 * PT Tradevance Global Resources — Google Sheets + Google Drive + Auto-Email Webhook
 *
 * Cara Update (100% Gratis — URL Web App tetap sama!):
 * 1. Buka Google Sheets Anda -> menu Extensions -> Apps Script.
 * 2. Ganti seluruh kode dengan isi terbaru file ini, lalu klik Save.
 * 3. Klik Deploy -> Manage deployments -> klik ikon Pensil (Edit) -> Version: "New version" -> Deploy.
 *    (Saat pertama kali memakai fitur Upload Dokumen ke Drive, Google akan meminta izin Google Drive — klik Allow/Izinkan.)
 * 4. Jika ke depan ada field baru di form website, cukup tambahkan nama kolom di HEADERS & array row di bawah.
 */

const SHEET_NAME = 'Inquiries';
const DRIVE_ROOT_FOLDER_NAME = 'Tradevance Inquiry Documents';
const NOTIFY_EMAIL = 'sales@tradevanceglobal.com';

const HEADERS = [
  'Timestamp (WIB)',
  'Reference ID',
  'Status',
  'Role',
  'Pre-Screening Score',
  'Pre-Screening Tier',
  'Full Name',
  'Job Title',
  'Company',
  'Website / LinkedIn',
  'Email',
  'Phone / WhatsApp',
  'Country',
  'Division / Category',
  'Product / Spec',
  'Est. Volume / Capacity',
  'Incoterms',
  'Port (POL / POD)',
  'Payment / Terms',
  'Role-Specific Details',
  'Uploaded Files',
  'Google Drive Folder',
  'Red Flags / Notes',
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
  } else if (sheet.getLastColumn() < HEADERS.length) {
    // Sinkronkan header baru tanpa menghapus data lama
    sheet.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]);
  }
  return sheet;
}

function getOrCreateRootFolder_() {
  const iter = DriveApp.getFoldersByName(DRIVE_ROOT_FOLDER_NAME);
  if (iter.hasNext()) {
    return iter.next();
  }
  return DriveApp.createFolder(DRIVE_ROOT_FOLDER_NAME);
}

function saveUploadedFiles_(referenceId, company, files) {
  if (!Array.isArray(files) || files.length === 0) {
    return { folderUrl: '', fileSummary: '', savedCount: 0 };
  }
  const root = getOrCreateRootFolder_();
  const safeCompany = String(company || 'Unknown').replace(/[^a-zA-Z0-9 _-]/g, '').slice(0, 60).trim();
  const folderName = referenceId + ' - ' + (safeCompany || 'Inquiry');
  const folder = root.createFolder(folderName);

  const savedNames = [];
  for (let i = 0; i < files.length; i++) {
    const f = files[i];
    if (!f || !f.base64 || !f.name) continue;
    try {
      const cleanName = String(f.name).replace(/[^\w.\- ]/g, '_').slice(0, 120);
      const slotPrefix = String(f.slotLabel || 'Doc').replace(/[^\w\- ]/g, '').slice(0, 40).trim();
      const finalName = slotPrefix ? slotPrefix + ' - ' + cleanName : cleanName;
      const mime = String(f.type || 'application/octet-stream');
      const bytes = Utilities.base64Decode(String(f.base64));
      const blob = Utilities.newBlob(bytes, mime, finalName);
      const driveFile = folder.createFile(blob);
      savedNames.push(finalName + ' (' + Math.round(bytes.length / 1024) + ' KB)');
      void driveFile;
    } catch (fileErr) {
      savedNames.push('FAILED: ' + String(f.name));
    }
  }

  return {
    folderUrl: folder.getUrl(),
    fileSummary: savedNames.join(' | '),
    savedCount: savedNames.length,
  };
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
    const raw = e && e.postData && e.postData.contents ? e.postData.contents : '{}';
    const data = JSON.parse(raw);

    if (!data.referenceId || !data.email || !data.company) {
      return ContentService.createTextOutput(
        JSON.stringify({ ok: false, error: 'Missing required fields' })
      ).setMimeType(ContentService.MimeType.JSON);
    }

    const timestampWib = formatTimestampWib_(new Date());

    // Simpan lampiran dokumen ke Google Drive privat pemilik sheet (bila ada)
    let uploadInfo = { folderUrl: '', fileSummary: '', savedCount: 0 };
    if (Array.isArray(data.files) && data.files.length > 0) {
      uploadInfo = saveUploadedFiles_(data.referenceId, data.company, data.files);
    }

    const sheet = getOrCreateSheet_();
    const scoreText = data.screeningScore != null ? String(data.screeningScore) + '/100' : '-';
    const redFlagsText = Array.isArray(data.redFlags) ? data.redFlags.join(' | ') : String(data.redFlags || '');

    const row = [
      timestampWib,
      safeCell_(data.referenceId),
      'new',
      safeCell_(data.role),
      safeCell_(scoreText),
      safeCell_(data.screeningTier || '-'),
      safeCell_(data.fullName),
      safeCell_(data.jobTitle || ''),
      safeCell_(data.company),
      safeCell_(data.website || ''),
      safeCell_(data.email),
      safeCell_(data.phone),
      safeCell_(data.country),
      safeCell_(data.division),
      safeCell_(data.productSpec),
      safeCell_(data.volume),
      safeCell_(data.incoterms),
      safeCell_(data.destination),
      safeCell_(data.paymentTerm),
      safeCell_(data.roleDetails || ''),
      safeCell_(uploadInfo.fileSummary || '-'),
      safeCell_(uploadInfo.folderUrl || '-'),
      safeCell_(redFlagsText || '-'),
      safeCell_(data.message),
      safeCell_(data.lang || 'en'),
      'tradevanceglobal.com',
    ];
    sheet.appendRow(row);

    // Kirim email notifikasi otomatis ke sales@tradevanceglobal.com
    const subject =
      '[' + data.referenceId + '] [' + String(data.role || '').toUpperCase() + ' · ' + scoreText + '] ' +
      data.company + ' (' + (data.division || 'General') + ')';

    const body = [
      'PT TRADEVANCE GLOBAL RESOURCES — NEW PRE-SCREENED INQUIRY',
      '==========================================================',
      'Reference ID    : ' + data.referenceId,
      'Date & Time     : ' + timestampWib,
      'Role / Type     : ' + data.role,
      'Pre-Screen Score: ' + scoreText + ' (' + (data.screeningTier || 'Initial Triage') + ')',
      'Note            : Automated initial triage only — human verification required.',
      '----------------------------------------------------------',
      'Name / PIC      : ' + data.fullName + (data.jobTitle ? ' (' + data.jobTitle + ')' : ''),
      'Company         : ' + data.company,
      'Website         : ' + (data.website || '-'),
      'Country         : ' + data.country,
      'Email           : ' + data.email,
      'Phone / WA      : ' + data.phone,
      'Division/Cat.   : ' + (data.division || '-'),
      'Product / Spec  : ' + (data.productSpec || '-'),
      'Volume/Capacity : ' + (data.volume || '-'),
      'Incoterms       : ' + (data.incoterms || '-'),
      'Port (POL/POD)  : ' + (data.destination || '-'),
      'Payment / Terms : ' + (data.paymentTerm || '-'),
      data.roleDetails ? 'Role Details    : ' + data.roleDetails : '',
      redFlagsText ? 'Triage Flags    : ' + redFlagsText : '',
      '----------------------------------------------------------',
      'Uploaded Docs   : ' + (uploadInfo.fileSummary || 'None attached'),
      uploadInfo.folderUrl ? 'Drive Folder    : ' + uploadInfo.folderUrl : '',
      '----------------------------------------------------------',
      'Message / Notes :',
      String(data.message || ''),
      '----------------------------------------------------------',
      'Manage in Admin CRM: https://tradevanceglobal.com/admin/',
    ].filter(Boolean).join('\n');

    MailApp.sendEmail({
      to: NOTIFY_EMAIL,
      replyTo: String(data.email || ''),
      subject: subject,
      body: body,
    });

    return ContentService.createTextOutput(
      JSON.stringify({
        ok: true,
        referenceId: data.referenceId,
        uploadedCount: uploadInfo.savedCount,
        driveFolderUrl: uploadInfo.folderUrl,
      })
    ).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(
      JSON.stringify({ ok: false, error: String(err) })
    ).setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet() {
  return ContentService.createTextOutput(
    JSON.stringify({ ok: true, service: 'Tradevance Inquiry & Document Webhook v2' })
  ).setMimeType(ContentService.MimeType.JSON);
}
