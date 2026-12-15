import styles from "./RecipeCard.module.css";

export default function RecipeCard({
  meal,
  isSaved,
  onClick,
  onToggleSave,
  animDelay = 0,
}) {
  const subLabel =
    meal.strCategory || (meal.strArea ? `${meal.strArea} Cuisine` : "Recipe");

  return (
    <article
      className={styles.card}
      style={{ animationDelay: `${animDelay}ms` }}
    >
      <button
        type="button"
        className={styles.cardTrigger}
        onClick={() => onClick(meal.idMeal)}
        aria-label={`View recipe for ${meal.strMeal}`}
      >
        <div className={styles.imgWrap}>
          <img
            src={`${meal.strMealThumb}/preview`}
            alt={meal.strMeal}
            loading="lazy"
            className={styles.img}
          />
          {meal.strArea && (
            <span className={styles.areaTag}>{meal.strArea}</span>
          )}
        </div>

        <div className={styles.body}>
          <h3 className={styles.title}>{meal.strMeal}</h3>
          <div className={styles.footer}>
            <span>{subLabel}</span>
            <span className={styles.cta}>Cook This &rarr;</span>
          </div>
        </div>
      </button>

      <button
        type="button"
        className={`${styles.saveBtn} ${isSaved ? styles.saved : ""}`}
        onClick={() => onToggleSave(meal)}
        aria-label={isSaved ? "Remove from saved" : "Save recipe"}
        title={isSaved ? "Saved" : "Save recipe"}
      >
        <svg
          viewBox="0 0 24 24"
          fill={isSaved ? "currentColor" : "none"}
          stroke="currentColor"
          strokeWidth="2"
          aria-hidden="true"
        >
          <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
        </svg>
      </button>
    </article>
  );
}
