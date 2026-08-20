import { Fragment } from 'react';
import Icon from '@/components/ui/Icon';
import ShieldCheck from './ShieldCheck';
import styles from './Platform.module.css';

export default function Platform({ content }) {
  const { trust, capabilities } = content;

  return (
    <section className="section" id="trust" aria-label={trust.title}>
      <div className={`container ${styles.stack}`}>
        <div className={styles.trustPanel}>
          <div className={styles.trustCopy}>
            <h3 className={styles.panelTitle}>{trust.title}</h3>
            <p className={styles.trustText}>
              {trust.leadIn}{' '}
              {trust.terms.map((term, i) => (
                <Fragment key={term}>
                  <strong>{term}</strong>
                  {i < trust.terms.length - 1 ? ' · ' : ' '}
                </Fragment>
              ))}
              {trust.leadOut}
              <br />
              {trust.tagline}
            </p>
          </div>
          <ShieldCheck size={96} />
        </div>

        <div className={styles.capabilitiesPanel}>
          <h3 className={styles.panelTitle}>{capabilities.title}</h3>
          <ul className={styles.pills}>
            {capabilities.items.map((item) => (
              <li key={item} className={styles.pill}>
                <Icon name="sparkle" size={12} />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
