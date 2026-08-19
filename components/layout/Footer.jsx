import Logo from '@/components/ui/Logo';
import styles from './Footer.module.css';

export default function Footer({ content }) {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.top}>
          <div className={styles.brandCol}>
            <Logo label={content.brand} tagline={content.tagline} />
            <p className={styles.description}>{content.description}</p>
          </div>

          <nav className={styles.linkCols} aria-label={content.brand}>
            {content.columns.map((column) => (
              <div key={column.id} className={styles.linkCol}>
                <h3 className={styles.colTitle}>{column.title}</h3>
                <ul>
                  {column.links.map((link) => (
                    <li key={link}>
                      <a href="#top" className={styles.link}>
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className={styles.bottom}>
          <p>{content.copyright}</p>
          <ul className={styles.countries}>
            {content.countries.map((country) => (
              <li key={country}>{country}</li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
