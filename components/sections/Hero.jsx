import Icon from '@/components/ui/Icon';
import Button from '@/components/ui/Button';
import styles from './Hero.module.css';

export default function Hero({ content }) {
  const { badge, titleLead, titleHighlight, titleTrail, subtitle, search, popularLabel, popular, stats, card } =
    content;

  return (
    <section className={styles.hero} id="top">
      <div className={styles.glow} aria-hidden="true" />

      <div className={`container ${styles.grid}`}>
        <div className={styles.copy}>
          <p className={styles.badge}>
            <span className={styles.dot} aria-hidden="true" />
            {badge}
          </p>

          <h1 className={styles.title}>
            {titleLead} <span className={styles.highlight}>{titleHighlight}</span> {titleTrail}
          </h1>

          <p className={styles.subtitle}>{subtitle}</p>

          {/* Presentational only — this landing page has no search backend. */}
          <form className={styles.search} onSubmit={(e) => e.preventDefault()} role="search">
            <div className={styles.field}>
              <Icon name="search" size={20} className={styles.fieldIcon} />
              <label className={styles.srOnly} htmlFor="hero-keyword">
                {search.keywordLabel}
              </label>
              <input
                id="hero-keyword"
                name="keyword"
                type="text"
                placeholder={search.keywordPlaceholder}
                autoComplete="off"
              />
            </div>

            <span className={styles.divider} aria-hidden="true" />

            <div className={styles.field}>
              <Icon name="location" size={20} className={styles.fieldIcon} />
              <label className={styles.srOnly} htmlFor="hero-location">
                {search.locationLabel}
              </label>
              <input
                id="hero-location"
                name="location"
                type="text"
                placeholder={search.locationPlaceholder}
                autoComplete="off"
              />
            </div>

            <Button type="submit" size="md" className={styles.searchBtn}>
              {search.submit}
            </Button>
          </form>

          <div className={styles.popular}>
            <span className={styles.popularLabel}>{popularLabel}</span>
            <ul className={styles.chips}>
              {popular.map((tag) => (
                <li key={tag}>
                  <a href="#jobs" className={styles.chip}>
                    {tag}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Decorative product preview: pure markup, so it adds no image weight
            and scales perfectly on every screen. */}
        <div className={styles.visual} aria-hidden="true">
          <div className={styles.card}>
            <div className={styles.cardTop}>
              <span className={styles.cardLogo}>N</span>
              <div>
                <p className={styles.cardTitle}>{card.title}</p>
                <p className={styles.cardMeta}>
                  {card.company} · {card.meta}
                </p>
              </div>
            </div>
            <div className={styles.cardRow}>
              <span className={styles.cardSalary}>{card.salary}</span>
              <span className={styles.cardMatch}>{card.match}</span>
            </div>
            <div className={styles.bars}>
              <span style={{ width: '94%' }} />
              <span style={{ width: '62%' }} />
              <span style={{ width: '78%' }} />
            </div>
          </div>

          <div className={styles.pill}>
            <Icon name="check" size={16} />
            {card.applied}
          </div>

          <div className={styles.miniStat}>
            <Icon name="briefcase" size={18} />
            <span>{stats[0].value}</span>
          </div>
        </div>
      </div>

      <div className={`container ${styles.statsWrap}`}>
        <dl className={styles.stats}>
          {stats.map((stat) => (
            <div key={stat.id} className={styles.stat}>
              <dt className={styles.statValue}>{stat.value}</dt>
              <dd className={styles.statLabel}>{stat.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
