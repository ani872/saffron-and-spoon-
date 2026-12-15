import styles from "./Footer.module.css";

const SOCIAL_LINKS = [
  {
    name: "Instagram",
    href: "https://instagram.com",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
      </svg>
    ),
  },
  {
    name: "YouTube",
    href: "https://youtube.com",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" />
        <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" />
      </svg>
    ),
  },
  {
    name: "X",
    href: "https://x.com",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path d="M4 4l11.733 16h4.267l-11.733-16z" />
        <path d="M4 20l6.768-6.768m2.46-2.46L20 4" />
      </svg>
    ),
  },
  {
    name: "Facebook",
    href: "https://facebook.com",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
      </svg>
    ),
  },
];

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer({ onSelectCuisine, onOpenSaved, onOpenLogin }) {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.topRow}>
          <div className={styles.brandBlock}>
            <div className={styles.brandTitle}>
              Saffron <span className={styles.amp}>&amp;</span> Spoon
            </div>
            <p className={styles.tagline}>
              Your anime-inspired global recipe archive — discover authentic Indian, Italian, Chinese, and Japanese dishes.
            </p>
          </div>

          <div className={styles.linksGroup}>
            <p className={styles.groupHeading}>Explore</p>
            <div className={styles.linkList}>
              <button type="button" onClick={() => onSelectCuisine("Indian")}>
                Indian Recipes
              </button>
              <button type="button" onClick={() => onSelectCuisine("Italian")}>
                Italian Recipes
              </button>
              <button type="button" onClick={() => onSelectCuisine("Chinese")}>
                Chinese Recipes
              </button>
              <button type="button" onClick={onOpenSaved}>
                Saved Box
              </button>
              <button type="button" onClick={onOpenLogin}>
                Chef Login
              </button>
            </div>
          </div>

          <div className={styles.socialGroup}>
            <p className={styles.groupHeading}>Follow Us</p>
            <div className={styles.socialIcons}>
              {SOCIAL_LINKS.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.socialBtn}
                  aria-label={item.name}
                  title={item.name}
                >
                  {item.icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className={styles.bottomBar}>
          <p>&copy; {CURRENT_YEAR} Saffron &amp; Spoon. All rights reserved.</p>
          <p className={styles.powered}>Powered by Anirban Ghosh</p>
        </div>
      </div>
    </footer>
  );
}
