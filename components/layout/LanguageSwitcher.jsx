'use client';

import { useEffect, useRef, useState } from 'react';
import { useLanguage } from '@/context/LanguageProvider';
import Icon from '@/components/ui/Icon';
import styles from './LanguageSwitcher.module.css';

/**
 * Swaps the active content dictionary. Every string on the page comes from the
 * provider, so one click here re-renders the whole site in the chosen language.
 */
export default function LanguageSwitcher({ label, compact = false }) {
  const { locale, setLocale, locales } = useLanguage();
  const [open, setOpen] = useState(false);
  const rootRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;

    const onPointerDown = (e) => {
      if (!rootRef.current?.contains(e.target)) setOpen(false);
    };
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };

    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  const active = locales.find((l) => l.code === locale);

  return (
    <div className={`${styles.root} ${compact ? styles.compact : ''}`} ref={rootRef}>
      <button
        type="button"
        className={styles.trigger}
        onClick={() => setOpen((v) => !v)}
        aria-label={label}
        aria-haspopup="listbox"
        aria-expanded={open}
      >
        <Icon name="globe" size={18} />
        <span className={styles.current}>{active?.short}</span>
        <Icon name="chevronDown" size={15} className={open ? styles.chevOpen : styles.chev} />
      </button>

      {open ? (
        <ul className={styles.menu} role="listbox" aria-label={label}>
          {locales.map((l) => (
            <li key={l.code}>
              <button
                type="button"
                role="option"
                aria-selected={l.code === locale}
                className={`${styles.option} ${l.code === locale ? styles.optionActive : ''}`}
                onClick={() => {
                  setLocale(l.code);
                  setOpen(false);
                }}
              >
                <span>{l.name}</span>
                {l.code === locale ? <Icon name="check" size={16} /> : null}
              </button>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
