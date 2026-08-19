import Icon from '@/components/ui/Icon';
import styles from './TestimonialCard.module.css';

export default function TestimonialCard({ testimonial }) {
  return (
    <figure className={styles.card}>
      <Icon name="quote" size={30} className={styles.mark} />

      <div className={styles.stars} aria-hidden="true">
        {Array.from({ length: 5 }, (_, i) => (
          <Icon key={i} name="star" size={15} />
        ))}
      </div>

      <blockquote className={styles.quote}>{testimonial.quote}</blockquote>

      <figcaption className={styles.author}>
        <span className={styles.avatar} aria-hidden="true">
          {testimonial.initials}
        </span>
        <span>
          <span className={styles.name}>{testimonial.name}</span>
          <span className={styles.role}>{testimonial.role}</span>
        </span>
      </figcaption>
    </figure>
  );
}
