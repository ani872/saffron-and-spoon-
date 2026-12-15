import styles from "./RecipeGrid.module.css";
import RecipeCard from "./RecipeCard";
import SkeletonCard from "./SkeletonCard";

export default function RecipeGrid({
  meals,
  loading,
  label,
  emptyMessage,
  showFallbackAll,
  onFallbackAll,
  savedIds,
  onCardClick,
  onToggleSave,
}) {
  if (loading) {
    return (
      <div className={styles.grid}>
        {Array.from({ length: 8 }).map((_, i) => (
          <SkeletonCard key={i} />
        ))}
      </div>
    );
  }

  if (!meals) return null;

  if (meals.length === 0) {
    return (
      <div className={styles.emptyWrap}>
        <p className={styles.empty}>{emptyMessage}</p>
        {showFallbackAll && (
          <button
            type="button"
            className={styles.fallbackBtn}
            onClick={onFallbackAll}
          >
            Search across all cuisines
          </button>
        )}
      </div>
    );
  }

  return (
    <>
      {label && (
        <p className={styles.info}>
          {meals.length} {meals.length === 1 ? "recipe" : "recipes"}{" "}
          <span>&middot; {label}</span>
        </p>
      )}
      <div className={styles.grid}>
        {meals.map((meal, i) => (
          <RecipeCard
            key={meal.idMeal}
            meal={meal}
            isSaved={savedIds.has(meal.idMeal)}
            onClick={onCardClick}
            onToggleSave={onToggleSave}
            animDelay={Math.min(i * 30, 240)}
          />
        ))}
      </div>
    </>
  );
}
