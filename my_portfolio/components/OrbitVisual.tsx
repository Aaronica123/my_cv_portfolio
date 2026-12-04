import styles from '@/styles/OrbitVisual.module.css';

export default function OrbitVisual() {
  return (
    <div className={styles.visual} aria-label="Abstract developer and strategy motif">
      <div className={styles.orbit}></div>
      <div className={styles.core}>
        <div className={styles.symbol}>&lt;/&gt;</div>
        <small>THINK · BUILD · SHIP</small>
      </div>
      <div className={`${styles.float} ${styles.f1}`}><b>01 /</b> Strategy first</div>
      <div className={`${styles.float} ${styles.f2}`}><span className={styles.dot}></span>Systems online</div>
      <div className={`${styles.float} ${styles.f3}`}><b>CI/CD</b> <span style={{ color: 'var(--muted)' }}>→ shipped</span></div>
    </div>
  );
}