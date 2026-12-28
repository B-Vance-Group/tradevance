import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { SITE_CONFIG } from './config';
import { getFirebaseDb, isFirebaseConfigured } from './firebase';

export type InquiryRole = 'buyer' | 'supplier' | 'partner' | 'os';

export type InquiryStatus =
  | 'new'
  | 'contacted'
  | 'qualifying'
  | 'quoted'
  | 'negotiation'
  | 'won'
  | 'archived';

export type InquiryPriority = 'normal' | 'high' | 'urgent';

export type InquirySource =
  | 'tradevanc.com'
  | 'manual_crm'
  | 'whatsapp'
  | 'email'
  | 'phone';

export interface TradeInquiryPayload {
  referenceId: string;
  role: InquiryRole;
  fullName: string;
  company: string;
  email: string;
  phone: string;
  country: string;
  division: string;
  productSpec: string;
  volume: string;
  incoterms: string;
  destination: string;
  paymentTerm: string;
  message: string;
  lang: 'en' | 'id';
  createdAtIso: string;
}

export interface CrmInquiryRecord extends TradeInquiryPayload {
  id: string;
  status: InquiryStatus;
  source: InquirySource;
  priority?: InquiryPriority;
  internalNotes?: string;
  assignedOwner?: string;
  serverCreatedAtMs?: number;
  updatedAtMs?: number;
}

export type StoredChannel = 'firestore' | 'formspree' | 'sheets' | 'local';

export interface PersistenceResult {
  storedChannels: StoredChannel[];
  errors: ('firestore' | 'formspree' | 'sheets')[];
}

export const INQUIRY_STATUSES: {
  id: InquiryStatus;
  labelEn: string;
  labelId: string;
}[] = [
  { id: 'new', labelEn: 'New', labelId: 'Baru' },
  { id: 'contacted', labelEn: 'Contacted', labelId: 'Dihubungi' },
  { id: 'qualifying', labelEn: 'Qualifying', labelId: 'Kualifikasi' },
  { id: 'quoted', labelEn: 'Quoted', labelId: 'Penawaran' },
  { id: 'negotiation', labelEn: 'Negotiation', labelId: 'Negosiasi' },
  { id: 'won', labelEn: 'Won / Contracted', labelId: 'Kontrak' },
  { id: 'archived', labelEn: 'Archived', labelId: 'Arsip' },
];

export const INQUIRY_PRIORITIES: {
  id: InquiryPriority;
  label: string;
}[] = [
  { id: 'normal', label: 'Normal' },
  { id: 'high', label: 'High' },
  { id: 'urgent', label: 'Urgent' },
];

export const CRM_SOURCES: {
  id: InquirySource;
  label: string;
}[] = [
  { id: 'tradevanc.com', label: 'Website' },
  { id: 'whatsapp', label: 'WhatsApp' },
  { id: 'email', label: 'Email' },
  { id: 'phone', label: 'Phone' },
  { id: 'manual_crm', label: 'Manual CRM' },
];

export function generateInquiryRef(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let suffix = '';
  for (let i = 0; i < 4; i++) {
    suffix += chars[Math.floor(Math.random() * chars.length)];
  }
  return `TV-${y}${m}${d}-${suffix}`;
}

function withTimeout<T>(promise: Promise<T>, ms: number, label: string): Promise<T> {
  return Promise.race([
    promise,
    new Promise<never>((_, reject) =>
      setTimeout(() => reject(new Error(`${label}-timeout`)), ms)
    ),
  ]);
}

export interface WebhookUploadFile {
  slotId: string;
  slotLabel: string;
  name: string;
  type: string;
  size: number;
  base64: string;
}

export interface WebhookExtras {
  jobTitle?: string;
  website?: string;
  roleDetails?: string;
  screeningScore?: number;
  screeningTier?: string;
  redFlags?: string[];
  files?: WebhookUploadFile[];
}

export async function persistTradeInquiry(
  payload: TradeInquiryPayload,
  extras?: WebhookExtras
): Promise<PersistenceResult> {
  const storedChannels: StoredChannel[] = [];
  const errors: ('firestore' | 'formspree' | 'sheets')[] = [];

  const tasks: Promise<void>[] = [];

  // 1. Firebase Firestore persistence (tradevance-os / tradevance-web-db)
  // Strictly sends ONLY the 19 required schema fields matching deployed firestore.rules.
  if (isFirebaseConfigured()) {
    tasks.push(
      (async () => {
        try {
          const db = getFirebaseDb();
          if (!db) throw new Error('no-db');
          await withTimeout(
            addDoc(collection(db, 'inquiries'), {
              ...payload,
              status: 'new',
              // Kept as 'tradevanc.com' to match deployed tradevance-web-db firestore.rules
              // (CRM UI displays label "Website"). Update together with rules deploy if desired.
              source: 'tradevanc.com',
              serverCreatedAt: serverTimestamp(),
            }),
            6000,
            'firestore'
          );
          storedChannels.push('firestore');
        } catch {
          errors.push('firestore');
        }
      })()
    );
  }

  // 2. Formspree auto-email notification to sales@tradevanceglobal.com (when configured)
  if (SITE_CONFIG.formspreeEndpoint) {
    tasks.push(
      (async () => {
        try {
          const res = await withTimeout(
            fetch(SITE_CONFIG.formspreeEndpoint, {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
                Accept: 'application/json',
              },
              body: JSON.stringify({
                _subject: `[${payload.referenceId}] Trade Inquiry — ${payload.company}`,
                _replyto: payload.email,
                ...payload,
                ...(extras
                  ? {
                      jobTitle: extras.jobTitle || '',
                      website: extras.website || '',
                      roleDetails: extras.roleDetails || '',
                      screeningScore: extras.screeningScore,
                      screeningTier: extras.screeningTier || '',
                      uploadedFiles: extras.files?.map((f) => f.name).join(', ') || '',
                    }
                  : {}),
              }),
            }),
            6000,
            'formspree'
          );
          if (res.ok) {
            storedChannels.push('formspree');
          } else {
            errors.push('formspree');
          }
        } catch {
          errors.push('formspree');
        }
      })()
    );
  }

  // 3. Google Sheets + Google Drive + Apps Script auto-email webhook (when configured)
  if (SITE_CONFIG.sheetsWebhookUrl) {
    const hasFiles = Boolean(extras?.files && extras.files.length > 0);
    tasks.push(
      (async () => {
        try {
          // Use text/plain + no-cors to avoid CORS preflight failures on Google Apps Script Web Apps
          await withTimeout(
            fetch(SITE_CONFIG.sheetsWebhookUrl, {
              method: 'POST',
              mode: 'no-cors',
              headers: {
                'Content-Type': 'text/plain;charset=utf-8',
              },
              body: JSON.stringify({
                ...payload,
                ...(extras || {}),
              }),
            }),
            hasFiles ? 18000 : 7000,
            'sheets'
          );
          storedChannels.push('sheets');
        } catch {
          errors.push('sheets');
        }
      })()
    );
  }

  await Promise.allSettled(tasks);

  // 4. Local browser backup record so the visitor never loses their RFQ reference
  try {
    const key = 'tradevance_inquiries';
    const existingRaw = window.localStorage.getItem(key);
    const existing = existingRaw ? JSON.parse(existingRaw) : [];
    const next = [payload, ...(Array.isArray(existing) ? existing.slice(0, 19) : [])];
    window.localStorage.setItem(key, JSON.stringify(next));
    storedChannels.push('local');
  } catch {
    // Storage unavailable (private mode); dispatch links still work
  }

  return { storedChannels, errors };
}

export function formatInquirySummary(p: TradeInquiryPayload): string {
  const roleMap: Record<InquiryRole, string> = {
    buyer: 'Buyer / Importer',
    supplier: 'Producer / Supplier',
    partner: 'Strategic Service Partner',
    os: 'Tradevance OS Early Access',
  };

  const lines = [
    `TRADEVANCE — B2B TRADE INQUIRY`,
    `Reference: ${p.referenceId}`,
    `Inquiry Type: ${roleMap[p.role]}`,
    `Date & Time: ${formatWibDateTime(undefined, p.createdAtIso)}`,
    `--------------------------------`,
    `Name: ${p.fullName}`,
    `Company: ${p.company}`,
    `Country: ${p.country}`,
    `Email: ${p.email}`,
    `Phone / WhatsApp: ${p.phone}`,
    `Division / Topic: ${p.division || 'General Inquiry'}`,
    p.productSpec ? `Product / Spec: ${p.productSpec}` : '',
    p.volume ? `Est. Volume: ${p.volume}` : '',
    p.incoterms ? `Incoterms: ${p.incoterms}` : '',
    p.destination ? `Port / Destination: ${p.destination}` : '',
    p.paymentTerm ? `Payment Expectation: ${p.paymentTerm}` : '',
    `--------------------------------`,
    `Details:`,
    p.message,
    `--------------------------------`,
    `Note: Exploratory inquiry — subject to verification & written contract.`,
  ].filter(Boolean);

  return lines.join('\n');
}

export function buildWhatsAppUrl(summary: string): string {
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(summary)}`;
}

export function buildMailtoUrl(p: TradeInquiryPayload, summary: string): string {
  const subject = `[${p.referenceId}] Trade Inquiry — ${p.company} (${p.division || 'General'})`;
  return `mailto:${SITE_CONFIG.salesEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(summary)}`;
}

export function buildBuyerReplyWhatsAppUrl(record: CrmInquiryRecord): string {
  const digits = record.phone.replace(/[^\d]/g, '');
  const text = `Hello ${record.fullName},\n\nThank you for contacting PT Tradevance Global Resources regarding inquiry ${record.referenceId} (${record.division || 'General Inquiry'}).\n\nWe are reviewing your requirement for ${record.company} and would be glad to discuss specifications and next verification steps.\n\nBest regards,\nPT Tradevance Global Resources\n${SITE_CONFIG.salesEmail}`;
  return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`;
}

export function buildBuyerReplyMailtoUrl(record: CrmInquiryRecord): string {
  const subject = `Re: [${record.referenceId}] PT Tradevance Global Resources — ${record.company}`;
  const body = `Dear ${record.fullName},\n\nThank you for your inquiry to PT Tradevance Global Resources (Reference: ${record.referenceId}).\n\nPlease note that all commercial discussions remain subject to contract, verification, and regulatory eligibility.\n\nBest regards,\nCommercial Desk\nPT Tradevance Global Resources\n${SITE_CONFIG.whatsappDisplay} | ${SITE_CONFIG.salesEmail}`;
  return `mailto:${record.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

function escapeCsvCell(value: unknown): string {
  let str = String(value == null ? '' : value);
  if (/^[=+\-@\t\r]/.test(str)) {
    str = `'${str}`;
  }
  return `"${str.replace(/"/g, '""')}"`;
}

function formatWibDateTime(ms?: number, iso?: string): string {
  const val = ms ? new Date(ms) : iso ? new Date(iso) : new Date();
  if (Number.isNaN(val.getTime())) return iso || '';
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Jakarta',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  }).formatToParts(val);
  const get = (t: string) => parts.find((p) => p.type === t)?.value || '';
  return `${get('year')}-${get('month')}-${get('day')} ${get('hour')}:${get('minute')}:${get('second')} WIB`;
}

export function buildInquiriesCsv(records: CrmInquiryRecord[]): string {
  const headers = [
    'Reference ID',
    'Status',
    'Priority',
    'Role',
    'Date & Time (WIB)',
    'Date & Time (UTC)',
    'Company',
    'Full Name',
    'Email',
    'Phone / WhatsApp',
    'Country',
    'Division',
    'Product / Spec',
    'Volume',
    'Incoterms',
    'Destination',
    'Payment Term',
    'Assigned Owner',
    'Source',
    'Internal Notes',
    'Message',
  ];
  const rows = records.map((r) => [
    r.referenceId,
    r.status,
    r.priority || 'normal',
    r.role,
    formatWibDateTime(r.serverCreatedAtMs, r.createdAtIso),
    r.createdAtIso,
    r.company,
    r.fullName,
    r.email,
    r.phone,
    r.country,
    r.division,
    r.productSpec,
    r.volume,
    r.incoterms,
    r.destination,
    r.paymentTerm,
    r.assignedOwner || '',
    r.source,
    r.internalNotes || '',
    r.message,
  ]);
  return [
    headers.map(escapeCsvCell).join(','),
    ...rows.map((row) => row.map(escapeCsvCell).join(',')),
  ].join('\r\n');
}
