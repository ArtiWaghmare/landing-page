import Icon from '@/components/ui/Icon';
import Button from '@/components/ui/Button';
import styles from './JobCard.module.css';

export default function JobCard({ job, labels }) {
  return (
    <article className={`${styles.card} ${job.featured ? styles.featured : ''}`}>
      <div className={styles.top}>
        <span className={styles.logo} aria-hidden="true">
          {job.logoText}
        </span>

        <div className={styles.identity}>
          <h3 className={styles.role}>{job.role}</h3>
          <p className={styles.company}>{job.company}</p>
        </div>

        <button type="button" className={styles.save} aria-label={`${labels.saveLabel}: ${job.role}`}>
          <Icon name="bookmark" size={18} />
        </button>
      </div>

      {job.featured ? <span className={styles.flag}>{job.featuredLabel}</span> : null}

      <ul className={styles.meta}>
        <li>
          <Icon name="location" size={16} />
          {job.location}
        </li>
        <li>
          <Icon name="briefcase" size={16} />
          {job.type}
        </li>
        <li>
          <Icon name="clock" size={16} />
          {labels.postedPrefix} {job.posted}
        </li>
      </ul>

      <ul className={styles.tags}>
        {job.tags.map((tag) => (
          <li key={tag} className={styles.tag}>
            {tag}
          </li>
        ))}
      </ul>

      <div className={styles.bottom}>
        <p className={styles.salary}>{job.salary}</p>
        <Button href="#signup" size="sm" variant="soft">
          {labels.apply}
        </Button>
      </div>
    </article>
  );
}
