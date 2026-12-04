import { navLinks } from '@/data/content';
import styles from '@/styles/Navbar.module.css';

export default function Navbar() {
  return (
    <nav className={styles.nav}>
      <a className={styles.brand} href="#home">AM<span>.</span></a>
      <div className={styles.navlinks}>
        {navLinks.map((l) => (
          <a key={l.href} href={l.href}>{l.label}</a>
        ))}
      </div>
      <a className={styles.navCta} href="mailto:k.aaronmutua@gmail.com">Lets talk ↗</a>
    </nav>
  );
}