import styles from './Corridor.module.css';
 
 export default function Corridor({ content }) {
   const { titleLead, titleItalic, titleAccent, panelTitle, panelText } = content;
 
   return (
     <section className="section" id="corridor" aria-labelledby="corridor-title">
       <div className="container">
         <h2 className={styles.title} id="corridor-title">
           {titleLead} <em className={styles.italic}>{titleItalic}</em>{' '}
           <span className={styles.accent}>{titleAccent}</span>
         </h2>
 
         <div className={styles.panel}>
           <div className={styles.copy}>
             <h3 className={styles.panelTitle}>{panelTitle}</h3>
             <p className={styles.panelText}>{panelText}</p>
           </div>
 
           <div className={styles.mapWrap} aria-hidden="true">
             <img src="/images/gcc.png" alt="India to GCC Corridor Map" className={styles.mapImg} />
           </div>
         </div>
       </div>
     </section>
   );
 }
