'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import { usePreferences } from './PreferencesProvider';
import styles from './FaqAccordion.module.css';

const FAQ_ITEMS = [
  {
    q: {
      en: 'Does listed product scope mean stock is immediately available?',
      id: 'Apakah daftar komoditas berarti stok langsung tersedia saat ini?',
    },
    a: {
      en: 'No. Product categories represent PT Tradevance Global Resources’ active and future sourcing mandate, not confirmed inventory or a binding offer. Actual availability, grade, allocation, pricing, and delivery timelines are verified per transaction before any commitment.',
      id: 'Tidak. Kategori produk merepresentasikan mandat pengadaan aktif maupun pengembangan Tradevance, bukan konfirmasi stok atau penawaran mengikat. Ketersediaan aktual, grade, alokasi, harga, dan jadwal pengiriman diverifikasi secara khusus per transaksi.',
    },
  },
  {
    q: {
      en: 'What payment and contract terms apply to B2B transactions?',
      id: 'Bagaimana ketentuan pembayaran dan kontrak untuk transaksi B2B?',
    },
    a: {
      en: 'All commercial terms are strictly subject to contract, verification, and bank compliance. Depending on commodity type and counterparty profile, transactions may utilize structured banking instruments such as an irrevocable Letter of Credit (LC) issued by a reputable bank or milestone-based transfers agreed in writing.',
      id: 'Seluruh ketentuan komersial tunduk pada kontrak tertulis, verifikasi, dan kepatuhan bank. Bergantung pada jenis komoditas dan profil mitra, transaksi dapat menggunakan instrumen perbankan terstruktur seperti Letter of Credit (LC) yang tidak dapat dibatalkan atau transfer sesuai kesepakatan tertulis.',
    },
  },
  {
    q: {
      en: 'How are product quality, weight, and origin verified?',
      id: 'Bagaimana mutu, kuantitas, dan asal produk diverifikasi?',
    },
    a: {
      en: 'Quality parameters are anchored to written specifications, batch Certificates of Analysis (COA), lab reports, and—where contracted—independent pre-shipment or loading-port inspection by qualified surveyors such as SGS or an equivalent mutually agreed agency.',
      id: 'Parameter mutu mengacu pada spesifikasi tertulis, COA batch, laporan laboratorium, dan—apabila disepakati dalam kontrak—inspeksi independen pra-pengapalan atau di pelabuhan muat melalui surveyor seperti SGS atau lembaga setara yang disepakati.',
    },
  },
  {
    q: {
      en: 'How do activated carbon and biochar differ from charcoal briquettes?',
      id: 'Apa perbedaan karbon aktif & biochar dibanding briket arang biasa?',
    },
    a: {
      en: 'They are technically distinct product families. Coconut shell charcoal and briquettes are our initial entry priority, while activated carbon (PAC/GAC/pelletized) and biochar require separate activation or pyrolysis processes, laboratory specifications (such as iodine number), and distinct industrial end-markets.',
      id: 'Ketiganya merupakan lini produk yang berbeda secara teknis. Arang dan briket tempurung kelapa adalah prioritas awal kami, sedangkan karbon aktif (PAC/GAC/pelet) dan biochar memerlukan proses aktivasi/pirolisis, uji laboratorium (seperti angka iodin), serta pasar industri yang berbeda.',
    },
  },
  {
    q: {
      en: 'What is required when submitting a Trade Inquiry or RFQ?',
      id: 'Apa saja informasi yang perlu disiapkan saat mengirim RFQ?',
    },
    a: {
      en: 'For faster qualification, include product name and target specification, estimated volume, preferred Incoterms (e.g., FOB or CIF), destination port, target delivery window, and payment expectation. Every web inquiry receives a reference ID and routes directly to our Jakarta commercial desk.',
      id: 'Untuk kualifikasi lebih cepat, sertakan nama produk dan spesifikasi, estimasi volume, preferensi Incoterms (mis. FOB/CIF), pelabuhan tujuan, jadwal pengiriman, dan ekspektasi pembayaran. Setiap pengajuan mendapat kode referensi otomatis ke tim komersial kami di Jakarta.',
    },
  },
  {
    q: {
      en: 'Can direct producers and manufacturers register as supply partners?',
      id: 'Apakah produsen atau pabrik langsung dapat mengajukan kerja sama pasokan?',
    },
    a: {
      en: 'Yes. We prioritize actual producers, processors, and parties holding demonstrable control of the source. Submit your company profile, product specifications, capacity, and export readiness via the Contact form under the "Producer / Supplier" role.',
      id: 'Ya. Kami memprioritaskan produsen, pengolah, dan pihak dengan kontrol sumber pasokan yang dapat dibuktikan. Kirimkan profil perusahaan, spesifikasi produk, kapasitas, dan kesiapan ekspor melalui formulir Kontak dengan peran "Produsen / Pemasok".',
    },
  },
];

export function FaqAccordion() {
  const { lang } = usePreferences();
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <div className={styles.list}>
      {FAQ_ITEMS.map((item, i) => {
        const isOpen = openIdx === i;
        return (
          <div key={i} className={`${styles.item} ${isOpen ? styles.itemOpen : ''}`}>
            <button
              type="button"
              id={`faq-trigger-${i + 1}`}
              aria-expanded={isOpen}
              onClick={() => setOpenIdx(isOpen ? null : i)}
              className={styles.trigger}
            >
              <span className={styles.num}>{String(i + 1).padStart(2, '0')}</span>
              <span className={styles.question}>{item.q[lang]}</span>
              <span className={styles.iconWrap} aria-hidden="true">
                <Plus size={16} />
              </span>
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  className={styles.answerWrap}
                >
                  <p className={styles.answer}>{item.a[lang]}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
