import styles from './Industries.module.css';

export default function Industries({ content }) {
  const { titleLead, titleAccent, items } = content;

  return (
    <section className="section" id="industries" aria-labelledby="industries-title">
      <div className="container">
        <h2 className={styles.title} id="industries-title">
          {titleLead} <span className={styles.accent}>{titleAccent}</span>
        </h2>

        <ul className={styles.pills}>
          {items.map((item) => (
            <li key={item} className={styles.pill}>
              <span className={styles.dot} aria-hidden="true" />
              {item}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
