import SectionHeading from '@/components/ui/SectionHeading';
import Icon from '@/components/ui/Icon';
import StepIcon from './StepIcons';
import styles from './Solutions.module.css';

export default function Solutions({ content }) {
  const { steps, caption } = content;

  return (
    <section className="section section--surface" id="solutions" aria-labelledby="solutions-title">
      <div className="container">
        <SectionHeading
          id="solutions-title"
          eyebrow={content.eyebrow}
          title={content.titleLead}
          titleAccent={content.titleAccent}
          align="start"
        />

        <div className={styles.panel}>
          <ol className={styles.flow}>
            {steps.map((step, i) => (
              <li key={step.id} className={styles.step}>
                <div className={styles.content}>
                  <div className={styles.iconWrap}>
                    <StepIcon id={step.icon} size={40} />
                    <span className={styles.number}>{step.number}</span>
                  </div>
                  <p className={styles.stepTitle}>{step.title}</p>
                </div>

                {i < steps.length - 1 ? (
                  <span className={styles.arrow} aria-hidden="true">
                    <Icon name="arrowRight" size={16} />
                  </span>
                ) : null}
              </li>
            ))}
          </ol>

          {caption ? <p className={styles.caption}>{caption}</p> : null}
        </div>
      </div>
    </section>
  );
}
