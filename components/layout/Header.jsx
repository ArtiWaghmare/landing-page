'use client';

import { useEffect, useState } from 'react';
import Logo from '@/components/ui/Logo';
import Button from '@/components/ui/Button';
import Icon from '@/components/ui/Icon';
import LanguageSwitcher from './LanguageSwitcher';
import styles from './Header.module.css';

export default function Header({ content }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Don't let the page scroll behind the open mobile sheet.
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <header className={`${styles.header} ${scrolled ? styles.scrolled : ''}`}>
      <div className={`container ${styles.bar}`}>
        <a href="#top" className={styles.brand} aria-label={content.brand}>
          <Logo label={content.brand} />
        </a>

        <nav className={styles.nav} aria-label={content.menuLabel}>
          {content.links.map((link) => (
            <a key={link.id} href={link.href} className={styles.link}>
              {link.label}
            </a>
          ))}
        </nav>

        <div className={styles.actions}>
          <LanguageSwitcher label={content.languageLabel} />
          <Button href="#login" variant="ghost" size="sm" className={styles.login}>
            {content.login}
          </Button>
          <Button href="#signup" variant="primary" size="sm">
            {content.signup}
          </Button>
        </div>

        <button
          type="button"
          className={styles.burger}
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? content.closeMenu : content.openMenu}
          aria-expanded={open}
          aria-controls="mobile-menu"
        >
          <Icon name={open ? 'close' : 'menu'} size={24} />
        </button>
      </div>

      <div id="mobile-menu" className={`${styles.sheet} ${open ? styles.sheetOpen : ''}`} hidden={!open}>
        <nav className={styles.sheetNav} aria-label={content.menuLabel}>
          {content.links.map((link) => (
            <a key={link.id} href={link.href} className={styles.sheetLink} onClick={() => setOpen(false)}>
              {link.label}
              <Icon name="arrowRight" size={18} />
            </a>
          ))}
        </nav>

        <div className={styles.sheetActions}>
          <LanguageSwitcher label={content.languageLabel} compact />
          <Button href="#login" variant="secondary" size="md" fullWidth>
            {content.login}
          </Button>
          <Button href="#signup" variant="primary" size="md" fullWidth>
            {content.signup}
          </Button>
        </div>
      </div>
    </header>
  );
}
