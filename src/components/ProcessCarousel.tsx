'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { usePreferences } from './PreferencesProvider';
import { WORKFLOW_STEPS } from '@/lib/i18n/content';
import styles from './ProcessCarousel.module.css';

export function ProcessCarousel() {
  const { lang } = usePreferences();
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  const total = WORKFLOW_STEPS.length;
  const step = WORKFLOW_STEPS[index];
  const progressPct = ((index + 1) / total) * 100;

  const goTo = (next: number) => {
    const wrapped = (next + total) % total;
    setDirection(next > index ? 1 : -1);
    setIndex(wrapped);
  };

  return (
    <div className={styles.wrap}>
      <div className={styles.topControls}>
        <div className={styles.counter} aria-live="polite">
          <span>{step.num}</span>
          <span className={styles.counterTotal}>/ 0{total}</span>
        </div>

        <div className={styles.navBtns}>
          <button
            type="button"
            id="carousel-prev"
            className={styles.circleBtn}
            onClick={() => goTo(index - 1)}
            aria-label={lang === 'en' ? 'Previous stage' : 'Tahap sebelumnya'}
          >
            <ChevronLeft size={18} />
          </button>
          <button
            type="button"
            id="carousel-next"
            className={styles.circleBtn}
            onClick={() => goTo(index + 1)}
            aria-label={lang === 'en' ? 'Next stage' : 'Tahap berikutnya'}
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>

      <div className={styles.progressTrack} aria-hidden="true">
        <div className={styles.progressFill} style={{ width: `${progressPct}%` }} />
      </div>

      <div className={styles.stagePills} role="tablist" aria-label="Trading workflow stages">
        {WORKFLOW_STEPS.map((s, i) => (
          <button
            key={s.num}
            type="button"
            role="tab"
            id={`workflow-tab-${s.num}`}
            aria-selected={index === i}
            onClick={() => goTo(i)}
            className={`${styles.pill} ${index === i ? styles.pillActive : ''}`}
          >
            <span className={styles.pillNum}>{s.num}</span>
            <span className={styles.pillKey}>{s.key[lang]}</span>
          </button>
        ))}
      </div>

      <div className={styles.cardStage} role="tabpanel">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={step.num}
            custom={direction}
            initial={{ opacity: 0, x: direction * 36 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: direction * -36 }}
            transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
            className={styles.card}
          >
            <span className={styles.bigNum}>{step.num}</span>
            <div>
              <h3 className={styles.title}>{step.title[lang]}</h3>
              <p className={styles.desc}>{step.desc[lang]}</p>
            </div>
            <div className={styles.gateBox}>
              <span className={styles.gateLabel}>
                {lang === 'en' ? 'Progression Gate' : 'Gerbang Validasi'}
              </span>
              <span className={styles.gateValue}>{step.gate[lang]}</span>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
