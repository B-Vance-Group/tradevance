import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { SITE_CONFIG } from './config';
import { getFirebaseDb, isFirebaseConfigured } from './firebase';

export type InquiryRole = 'buyer' | 'supplier' | 'partner' | 'os';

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

export interface PersistenceResult {
  storedChannels: ('firestore' | 'formspree' | 'local')[];
  errors: string[];
}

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

export async function persistTradeInquiry(
  payload: TradeInquiryPayload
): Promise<PersistenceResult> {
  const storedChannels: ('firestore' | 'formspree' | 'local')[] = [];
  const errors: string[] = [];

  // 1. Firebase Firestore persistence with a 6s timeout so strict corporate firewalls/proxies never stall submission
  if (isFirebaseConfigured()) {
    try {
      const db = getFirebaseDb();
      if (db) {
        const writePromise = addDoc(collection(db, 'inquiries'), {
          ...payload,
          status: 'new',
          source: 'tradevanc.com',
          serverCreatedAt: serverTimestamp(),
        });
        const timeoutPromise = new Promise<never>((_, reject) =>
          setTimeout(() => reject(new Error('firestore-timeout')), 6000)
        );
        await Promise.race([writePromise, timeoutPromise]);
        storedChannels.push('firestore');
      }
    } catch {
      errors.push('firestore');
    }
  }

  // 2. Optional Formspree endpoint persistence (when NEXT_PUBLIC_FORMSPREE_ENDPOINT is provided)
  if (SITE_CONFIG.formspreeEndpoint) {
    try {
      const res = await fetch(SITE_CONFIG.formspreeEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          _subject: `[${payload.referenceId}] Trade Inquiry — ${payload.company}`,
          ...payload,
        }),
      });
      if (res.ok) {
        storedChannels.push('formspree');
      } else {
        errors.push('formspree');
      }
    } catch {
      errors.push('formspree');
    }
  }

  // 3. Local browser backup record so the visitor never loses their RFQ reference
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
    `Date: ${new Date(p.createdAtIso).toUTCString()}`,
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
  return `mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(summary)}`;
}
