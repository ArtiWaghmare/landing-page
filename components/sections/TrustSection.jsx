import Icon from '@/components/ui/Icon';
import styles from './TrustSection.module.css';

export default function TrustSection({ content }) {
  return (
    <section className={styles.section} aria-labelledby="trust-title">
      <div className="container">
        <h2 className={styles.title} id="trust-title">
          {content.title}
        </h2>

        <div className={styles.split}>
          <div className={styles.block}>
            <p className={styles.label}>{content.industriesLabel}</p>
            <ul className={styles.pill}>
              {content.industries.map((industry) => (
                <li key={industry}>{industry}</li>
              ))}
            </ul>
          </div>

          <div className={styles.block}>
            <p className={styles.label}>{content.countriesLabel}</p>
            <ul className={styles.countries}>
              {content.countries.map((country) => (
                <li key={country.id} className={styles.country}>
                  <span className={styles.flag} aria-hidden="true">
                    {country.flag}
                  </span>
                  {country.name}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <dl className={styles.stats}>
          {content.stats.map((stat) => (
            <div key={stat.id} className={styles.stat}>
              <dt className={styles.statValue}>{stat.value}</dt>
              <dd className={styles.statLabel}>{stat.label}</dd>
            </div>
          ))}
        </dl>

        <ul className={styles.compliance}>
          {content.compliance.map((item) => (
            <li key={item}>
              <Icon name="sparkle" size={12} />
              {item}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
