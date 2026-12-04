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
          Im Aaron Mutua — a developer who enjoys turning complex problems into useful, dependable software. I bring the same mindset to code that I bring to the court, the chessboard and the game: think ahead, stay curious, execute well.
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