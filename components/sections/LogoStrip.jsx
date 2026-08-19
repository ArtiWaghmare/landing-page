import styles from './LogoStrip.module.css';

/**
 * Asset filenames are not user-facing copy, so they stay here rather than in
 * the content files. Order matches `logos.companies` in every dictionary.
 */
const MARKS = ['northwind', 'vertexa', 'lumora', 'finpeak', 'zentro', 'aurelia'];

export default function LogoStrip({ content }) {
  return (
    <section className={styles.strip} aria-label={content.title}>
      <div className="container">
        <p className={styles.title}>{content.title}</p>
        <ul className={styles.list}>
          {content.companies.map((name, i) => (
            <li key={MARKS[i]} className={styles.item}>
              {/* Plain <img> on purpose: these are already-minimal SVGs, so
                  next/image would add a wrapper without shrinking anything.
                  Explicit dimensions reserve space and keep CLS at zero. */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`/logos/${MARKS[i]}.svg`}
                alt=""
                width={28}
                height={28}
                loading="lazy"
                decoding="async"
              />
              <span>{name}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
