import styles from "./Navbar.module.css";

export default function Navbar({
  onReset,
  onRandom,
  showSaved,
  onToggleSaved,
  savedCount,
  user,
  onOpenAuth,
  onLogout,
}) {
  const firstName = user?.name?.split(" ")[0] || "";
  const initial = firstName.charAt(0).toUpperCase();

  return (
    <header className={styles.nav}>
      <div className={styles.inner}>
        <button
          type="button"
          className={styles.brand}
          onClick={onReset}
          aria-label="Saffron and Spoon Home"
        >
          <span className={styles.logoBadge} aria-hidden="true">
            <svg viewBox="0 0 28 28" fill="none">
              <path
                d="M9.5 7.5c0-1.4 1.2-2.2 1.2-3.5M14 6.8c0-1.4 1.2-2.2 1.2-3.5M18.5 7.5c0-1.4 1.2-2.2 1.2-3.5"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <path
                d="M5 13h18c0 5-3.8 8.8-9 8.8S5 18 5 13Z"
                fill="#fff"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinejoin="round"
              />
              <path
                d="M9.5 23.5h9"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
            </svg>
          </span>
          <span className={styles.brandTextWrap}>
            <span className={styles.brandTitle}>
              Saffron <span className={styles.amp}>&amp;</span> Spoon
            </span>
            <span className={styles.brandSub}>ANIME KITCHEN</span>
          </span>
        </button>

        <div className={styles.actions}>
          <button
            type="button"
            className={`${styles.navBtn} ${showSaved ? styles.active : ""}`}
            onClick={onToggleSaved}
          >
            <svg
              viewBox="0 0 24 24"
              fill={showSaved ? "currentColor" : "none"}
              stroke="currentColor"
              strokeWidth="2.1"
              aria-hidden="true"
            >
              <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
            </svg>
            <span>Saved</span>
            {savedCount > 0 && (
              <span className={styles.savedBadge}>{savedCount}</span>
            )}
          </button>

          <button
            type="button"
            className={`${styles.navBtn} ${styles.navBtnAccent}`}
            onClick={onRandom}
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.1"
              aria-hidden="true"
            >
              <path d="M16 3h5v5M4 20L21 3M21 16v5h-5M15 15l6 6M4 4l5 5" />
            </svg>
            <span>Surprise Me</span>
          </button>

          {user ? (
            <div className={styles.userGroup}>
              <span className={styles.userPill} title={user.email}>
                <span className={styles.avatar}>{initial}</span>
                <span className={styles.userName}>{firstName}</span>
              </span>
              <button
                type="button"
                className={styles.logoutBtn}
                onClick={onLogout}
              >
                Logout
              </button>
            </div>
          ) : (
            <button
              type="button"
              className={`${styles.navBtn} ${styles.loginBtn}`}
              onClick={onOpenAuth}
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.1"
                aria-hidden="true"
              >
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                <circle cx="12" cy="7" r="4" />
              </svg>
              <span>Login</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
