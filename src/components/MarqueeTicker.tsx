'use client';

import { usePreferences } from './PreferencesProvider';
import styles from './MarqueeTicker.module.css';

const ITEMS_EN = [
  'Crude Oil & EN590 10PPM',
  'Aviation Fuel Jet A-1',
  'Nickel · Copper · Gold',
  'Coal & Silica Sand',
  'UCO & CPO Biofuels',
  'Coconut Shell Charcoal',
  'Indonesian Spices & Cocoa',
  'Direct Producer Qualification',
  'SGS / Independent Inspection',
  'FOB · CIF · Incoterms®',
  'Jakarta HQ · Global Reach',
];

const ITEMS_ID = [
  'Minyak Mentah & EN590 10PPM',
  'Bahan Bakar Jet A-1',
  'Nikel · Tembaga · Emas',
  'Batubara & Pasir Silika',
  'Biofuel UCO & CPO',
  'Arang & Briket Kelapa',
  'Rempah & Kakao Indonesia',
  'Kualifikasi Produsen Langsung',
  'Inspeksi Independen / SGS',
  'FOB · CIF · Incoterms®',
  'Kantor Pusat Jakarta · Global',
];

export function MarqueeTicker() {
  const { lang } = usePreferences();
  const list = lang === 'en' ? ITEMS_EN : ITEMS_ID;

  return (
    <div className={styles.strip} aria-label="Core commodities and trading capabilities">
      <div className={styles.track}>
        <div className={styles.group}>
          {list.map((text, idx) => (
            <span key={`a-${idx}`} className={styles.item}>
              {text}
              <span className={styles.star} aria-hidden="true">✦</span>
            </span>
          ))}
        </div>
        <div className={styles.group} aria-hidden="true">
          {list.map((text, idx) => (
            <span key={`b-${idx}`} className={styles.item}>
              {text}
              <span className={styles.star}>✦</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
