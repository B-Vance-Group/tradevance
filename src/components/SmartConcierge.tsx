'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, MessageCircleQuestion, Send, X } from 'lucide-react';
import { usePreferences } from './PreferencesProvider';
import {
  answerConciergeQuery,
  QUICK_PROMPTS,
  type ConciergeAction,
} from '@/lib/conciergeKb';
import { trackEvent } from '@/lib/analytics';
import styles from './SmartConcierge.module.css';

interface ChatMessage {
  id: string;
  sender: 'bot' | 'user';
  text: string;
  actions?: ConciergeAction[];
}

function renderSimpleMarkdown(text: string) {
  return text.split('\n').map((line, i) => {
    const parts = line.split(/(\*\*[^*]+\*\*)/g);
    return (
      <span key={i} className={styles.msgLine}>
        {parts.map((part, j) =>
          part.startsWith('**') && part.endsWith('**') ? (
            <strong key={j}>{part.slice(2, -2)}</strong>
          ) : (
            <span key={j}>{part}</span>
          )
        )}
      </span>
    );
  });
}

export function SmartConcierge() {
  const pathname = usePathname() || '/';
  const { lang } = usePreferences();
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const scrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setMessages([
      {
        id: 'welcome',
        sender: 'bot',
        text:
          lang === 'en'
            ? 'Hello! I am the **Tradevance Assistant**. Ask me about our products, charcoal vs activated carbon, buyer RFQ, freight & vessel booking, supplier registration, NIB/NPWP/KBLI, or office contact details.'
            : 'Halo! Saya **Asisten Tradevance**. Silakan tanyakan seputar produk, arang vs karbon aktif, RFQ pembeli, pengiriman & kapal, pendaftaran supplier, legalitas NIB/NPWP/KBLI, atau kontak kantor.',
      },
    ]);
  }, [lang]);

  useEffect(() => {
    if (!open) return;
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages, open]);

  if (pathname.startsWith('/admin')) return null;

  const ask = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    const reply = answerConciergeQuery(trimmed, lang);
    trackEvent('concierge_query', { lang, query_len: trimmed.length });
    setMessages((prev) => [
      ...prev,
      { id: `u-${Date.now()}`, sender: 'user', text: trimmed },
      {
        id: `b-${Date.now() + 1}`,
        sender: 'bot',
        text: reply.text,
        actions: reply.actions,
      },
    ]);
    setInput('');
  };

  return (
    <>
      {/* Sleek circular Assistant FAB positioned directly above the circular WhatsApp logo */}
      <button
        type="button"
        id="floating-ai-concierge-btn"
        className={styles.fab}
        onClick={() => setOpen((v) => !v)}
        aria-label={
          open
            ? lang === 'en'
              ? 'Close Tradevance Assistant'
              : 'Tutup Asisten Tradevance'
            : lang === 'en'
            ? 'Open Tradevance Assistant'
            : 'Buka Asisten Tradevance'
        }
        aria-expanded={open}
        title={lang === 'en' ? 'Tradevance Assistant' : 'Asisten Tradevance'}
      >
        <span className={styles.tooltip} aria-hidden="true">
          {lang === 'en' ? 'Tradevance Assistant' : 'Asisten Tradevance'}
        </span>
        {open ? <X size={22} /> : <MessageCircleQuestion size={23} strokeWidth={2} />}
      </button>

      <AnimatePresence>
        {open && (
          <motion.aside
            id="concierge-panel"
            role="dialog"
            aria-modal="false"
            aria-label="Tradevance Assistant"
            className={styles.panel}
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.96 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className={styles.header}>
              <div className={styles.headerBrand}>
                <span className={styles.avatar}>
                  <MessageCircleQuestion size={16} strokeWidth={2} />
                </span>
                <div>
                  <div className={styles.title}>
                    {lang === 'en' ? 'Tradevance Assistant' : 'Asisten Tradevance'}
                  </div>
                  <div className={styles.subtitle}>
                    {lang === 'en' ? 'Global Trade Support' : 'Pusat Informasi Resmi'}
                  </div>
                </div>
              </div>
              <button
                type="button"
                id="concierge-close-btn"
                onClick={() => setOpen(false)}
                className={styles.closeBtn}
                aria-label="Close assistant"
              >
                <X size={16} />
              </button>
            </div>

            <div className={styles.messages} ref={scrollRef}>
              {messages.map((m) => (
                <div
                  key={m.id}
                  className={m.sender === 'user' ? styles.userBubble : styles.botBubble}
                >
                  <div className={styles.msgBody}>{renderSimpleMarkdown(m.text)}</div>
                  {m.actions && m.actions.length > 0 && (
                    <div className={styles.actionRow}>
                      {m.actions.map((act) =>
                        act.external ? (
                          <a
                            key={act.href + act.labelEn}
                            href={act.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={styles.actionChip}
                          >
                            <span>{lang === 'en' ? act.labelEn : act.labelId}</span>
                            <ArrowUpRight size={12} />
                          </a>
                        ) : (
                          <Link
                            key={act.href + act.labelEn}
                            href={act.href}
                            className={styles.actionChip}
                            onClick={() => setOpen(false)}
                          >
                            <span>{lang === 'en' ? act.labelEn : act.labelId}</span>
                            <ArrowUpRight size={12} />
                          </Link>
                        )
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div className={styles.quickRow} aria-label="Quick questions">
              {QUICK_PROMPTS.map((qp) => (
                <button
                  key={qp.id}
                  type="button"
                  className={styles.quickChip}
                  onClick={() => ask(lang === 'en' ? qp.queryEn : qp.queryId)}
                >
                  {lang === 'en' ? qp.labelEn : qp.labelId}
                </button>
              ))}
            </div>

            <form
              className={styles.inputBar}
              onSubmit={(e) => {
                e.preventDefault();
                ask(input);
              }}
            >
              <input
                type="text"
                id="concierge-input"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={
                  lang === 'en'
                    ? 'Ask about divisions, NIB, supplier form…'
                    : 'Tanya divisi, NIB, daftar supplier…'
                }
                className={styles.input}
                aria-label="Ask Tradevance Assistant"
              />
              <button
                type="submit"
                id="concierge-send-btn"
                className={styles.sendBtn}
                disabled={!input.trim()}
                aria-label="Send question"
              >
                <Send size={15} />
              </button>
            </form>
          </motion.aside>
        )}
      </AnimatePresence>
    </>
  );
}
