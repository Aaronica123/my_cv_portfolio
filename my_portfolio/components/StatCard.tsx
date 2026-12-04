import styles from '@/styles/StatCard.module.css';

export default function StatCard({ value, label }:{value:string,label:string}) {
  return (
    <div className={styles.stat}>
      <strong>{value}</strong>
      <span>{label}</span>
    </div>
  );
}