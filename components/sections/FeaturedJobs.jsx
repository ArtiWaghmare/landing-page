import SectionHeading from '@/components/ui/SectionHeading';
import Button from '@/components/ui/Button';
import Icon from '@/components/ui/Icon';
import JobCard from '@/components/cards/JobCard';
import styles from './FeaturedJobs.module.css';

export default function FeaturedJobs({ content }) {
  const labels = {
    apply: content.apply,
    saveLabel: content.saveLabel,
    postedPrefix: content.postedPrefix,
  };

  return (
    <section className="section" id="jobs" aria-labelledby="jobs-title">
      <div className="container">
        <div className={styles.head}>
          <SectionHeading
            id="jobs-title"
            align="start"
            title={content.title}
            subtitle={content.subtitle}
          />
          <Button href="#signup" variant="secondary" size="md" className={styles.headCta}>
            {content.viewAll}
            <Icon name="arrowRight" size={18} />
          </Button>
        </div>

        <ul className={styles.grid}>
          {content.items.map((job) => (
            <li key={job.id}>
              <JobCard job={job} labels={labels} />
            </li>
          ))}
        </ul>

        <div className={styles.mobileCta}>
          <Button href="#signup" variant="secondary" size="md" fullWidth>
            {content.viewAll}
          </Button>
        </div>
      </div>
    </section>
  );
}
