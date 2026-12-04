import styles from '@/styles/Footer.module.css';

export default function Footer(): React.JSX.Element {
  return (
    <footer className={styles.footer}>
      <span>© 2026 AARON MUTUA</span>
      <span>BUILT WITH CURIOSITY · DEPLOYED WITH INTENT</span>
      <span><a href="#home">BACK TO TOP ↑</a></span>
    </footer>
  );
}