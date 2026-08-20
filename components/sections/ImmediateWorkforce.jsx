import styles from './ImmediateWorkforce.module.css';
 
 export default function ImmediateWorkforce({ content }) {
   const { titleLead, titleAccent, titleTrail, cardTitle, leadIn, bold, leadOut } = content;
 
   return (
     <section className="section section--surface" id="immediate-workforce" aria-labelledby="immediate-title">
       <div className="container">
         <h2 className={styles.title} id="immediate-title">
           {titleLead} <span className={styles.accent}>{titleAccent}</span> {titleTrail}
         </h2>
 
         <div className={styles.panel}>
           <div className={styles.mapWrap} aria-hidden="true">
             <img src="/images/glowing.gif" alt="GCC Map" className={styles.mapImg} />
           </div>

          <div className={styles.card}>
            <h3 className={styles.cardTitle}>{cardTitle}</h3>
            <p className={styles.cardText}>
              {leadIn} <strong>{bold}</strong> {leadOut}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
