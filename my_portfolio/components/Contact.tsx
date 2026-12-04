import styles from '@/styles/Contact.module.css';

const links = [
  { href: 'mailto:k.aaronmutua@gmail.com', label: '✉ \u00A0 k.aaronmutua@gmail.com' },
  { href: 'https://github.com/Aaronica123', label: '⌘ \u00A0 GitHub ↗', external: true },
  { href: 'https://linkedin.com/in/aaron-mutua-62687a268', label: 'in \u00A0 LinkedIn ↗', external: true },
];

export default function Contact() {
  return (
    <section id="contact">
      <div className={styles.contact}>
        <div>
          <div className={styles.kicker}>06 / Your move</div>
          <h2>Have a problem<br />worth solving?</h2>
          <p>
            Im open to opportunities, collaborations and conversations about building useful software. Lets make something that works — and works well.
          </p>
          <a className={styles.btn} href="mailto:k.aaronmutua@gmail.com">Start a conversation ↗</a>
        </div>
        <div className={styles.links}>
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              target={l.external ? '_blank' : undefined}
              rel={l.external ? 'noreferrer' : undefined}
            >
              {l.label}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}