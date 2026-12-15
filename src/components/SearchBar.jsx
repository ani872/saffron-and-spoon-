import styles from "./SearchBar.module.css";

const CUISINES = [
  "All",
  "Indian",
  "Italian",
  "Chinese",
  "Mexican",
  "Japanese",
  "Thai",
  "American",
];

export default function SearchBar({
  inputValue,
  onInputChange,
  activeArea,
  activeCategory,
  popularCategories,
  recentSearches,
  onSearch,
  onSelectArea,
  onSelectCategory,
  onSelectRecent,
  onClearRecent,
}) {
  function handleSubmit(e) {
    e.preventDefault();
    const trimmed = inputValue.trim();
    if (trimmed) {
      onSearch(trimmed);
    } else if (activeArea !== "All") {
      onSelectArea(activeArea);
    }
  }

  function handleClearInput() {
    onInputChange("");
    if (activeArea !== "All") {
      onSelectArea(activeArea);
    } else {
      onSearch("");
    }
  }

  return (
    <section className={styles.section}>
      {/* Live Animated Anime Kitchen Background */}
      <div className={styles.bgLayer} aria-hidden="true" />
      <div className={styles.bgOverlay} aria-hidden="true" />

      {/* Floating Anime Sparkles & Glowing Spice Motes */}
      <span className={`${styles.sparkle} ${styles.s1}`} aria-hidden="true">✦</span>
      <span className={`${styles.sparkle} ${styles.s2}`} aria-hidden="true">✦</span>
      <span className={`${styles.sparkle} ${styles.s3}`} aria-hidden="true">✧</span>
      <span className={`${styles.sparkle} ${styles.s4}`} aria-hidden="true">✦</span>
      <span className={`${styles.mote} ${styles.m1}`} aria-hidden="true" />
      <span className={`${styles.mote} ${styles.m2}`} aria-hidden="true" />
      <span className={`${styles.mote} ${styles.m3}`} aria-hidden="true" />
      <span className={`${styles.mote} ${styles.m4}`} aria-hidden="true" />

      <div className={styles.inner}>
        <p className={styles.eyebrow}>✦ Anime Culinary Archive ✦</p>
        <h1 className={styles.heading}>
          Cook something <span className={styles.headingGlow}>unforgettable</span> today
        </h1>
        <p className={styles.sub}>
          Explore authentic Indian, Italian, Chinese, and world dishes — with step-by-step recipes &amp; interactive ingredients.
        </p>

        <form className={styles.form} onSubmit={handleSubmit}>
          <div className={styles.searchBox}>
            <svg
              className={styles.searchIcon}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              aria-hidden="true"
            >
              <circle cx="11" cy="11" r="8" />
              <path d="M21 21l-4.35-4.35" />
            </svg>
            <input
              className={styles.input}
              type="text"
              placeholder="Search dish or cuisine — Biryani, Paneer, Pasta, Ramen…"
              value={inputValue}
              onChange={(e) => onInputChange(e.target.value)}
              autoComplete="off"
              spellCheck="false"
            />
            {inputValue && (
              <button
                type="button"
                className={styles.clearBtn}
                onClick={handleClearInput}
                aria-label="Clear search"
              >
                &#x2715;
              </button>
            )}
            <button className={styles.searchBtn} type="submit">
              Search
            </button>
          </div>
        </form>

        <div className={styles.cuisines} role="tablist" aria-label="Filter by cuisine">
          {CUISINES.map((area) => (
            <button
              key={area}
              type="button"
              role="tab"
              aria-selected={activeArea === area && !activeCategory}
              className={`${styles.cuisineBtn} ${
                activeArea === area && !activeCategory ? styles.cuisineActive : ""
              }`}
              onClick={() => onSelectArea(area)}
            >
              {area}
            </button>
          ))}
        </div>

        {popularCategories.length > 0 && (
          <div className={styles.tags}>
            <span className={styles.tagLabel}>Popular:</span>
            {popularCategories.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`${styles.tag} ${
                  activeCategory === cat ? styles.tagActive : ""
                }`}
                onClick={() => onSelectCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        )}

        {recentSearches.length > 0 && (
          <div className={`${styles.tags} ${styles.recentRow}`}>
            <span className={styles.tagLabel}>Recent:</span>
            {recentSearches.map((term) => (
              <button
                key={term}
                type="button"
                className={styles.tag}
                onClick={() => onSelectRecent(term)}
              >
                {term}
              </button>
            ))}
            <button
              type="button"
              className={styles.clearRecent}
              onClick={onClearRecent}
            >
              Clear
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
