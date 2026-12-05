import { heroMicro } from '@/data/content';
import OrbitVisual from './OrbitVisual';
import styles from '@/styles/Hero.module.css';

export default function Hero() {
  return (
    <section className={styles.hero} id="home">
      <div>
        <div className={styles.eyebrow}>Junior developer · Nairobi, Kenya</div>
        <h1>
          Build with<br />
          <span className="outline">precision.</span><br />
          <span className="accent">Play to win.</span>
        </h1>
        <p className={styles.lead}>
          
        </p>
        <div className={styles.actions}>
          <a className={`${styles.btn} ${styles.primary}`} href="#work">Explore my work <span>↘</span></a>
          <a className={`${styles.btn} ${styles.ghost}`} href="mailto:k.aaronmutua@gmail.com">Get in touch ↗</a>
        </div>
        <div className={styles.micro}>
          {heroMicro.map((m) => <span key={m}>{m}</span>)}
        </div>
      </div>
      <OrbitVisual />
    </section>
  );
}