import styles from '@/styles/Ticker.module.css';

const items = [
  'CODE WITH INTENT', '♟ STRATEGY', 'SHIP WITH CONFIDENCE',
  '🎾 DISCIPLINE', 'LEVEL UP', 'CODE WITH INTENT',
];

export default function Ticker() {
  return (
    <div className={styles.ticker}>
      <div>
        {items.map((t, i) => <span key={i}>{t}</span>)}
      </div>
    </div>
  );
}