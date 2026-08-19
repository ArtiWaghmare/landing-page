import Logo from '@/components/ui/Logo';
import Icon from '@/components/ui/Icon';
import Button from '@/components/ui/Button';
import styles from './Footer.module.css';

export default function Footer({ content }) {
  const { newsletter } = content;

  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.top}>
          <div className={styles.brandCol}>
            <Logo label={content.brand} showTagline={false} />
            <p className={styles.description}>{content.description}</p>

            <ul className={styles.social} aria-label={content.socialLabel}>
              {content.social.map((item) => (
                <li key={item.id}>
                  <a href={`#${item.id}`} className={styles.socialLink} aria-label={item.label}>
                    <Icon name={item.id} size={18} />
                  </a>
                </li>
              ))}
            </ul>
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

        <div className={styles.newsletter}>
          <div>
            <h3 className={styles.newsTitle}>{newsletter.title}</h3>
            <p className={styles.newsText}>{newsletter.description}</p>
          </div>

          {/* Presentational: no subscription backend is wired up here. */}
          <form className={styles.form} onSubmit={(e) => e.preventDefault()}>
            <label className={styles.srOnly} htmlFor="footer-email">
              {newsletter.emailLabel}
            </label>
            <div className={styles.inputWrap}>
              <Icon name="mail" size={18} className={styles.inputIcon} />
              <input
                id="footer-email"
                type="email"
                name="email"
                placeholder={newsletter.placeholder}
                autoComplete="email"
                required
              />
            </div>
            <Button type="submit" size="md">
              {newsletter.submit}
            </Button>
          </form>
        </div>

        <div className={styles.bottom}>
          <p>{content.copyright}</p>
        </div>
      </div>
    </footer>
  );
}
