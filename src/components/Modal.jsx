import { useState, useEffect } from "react";
import styles from "./Modal.module.css";
import { getIngredients, getSteps, getYouTubeId } from "../api";

export default function Modal({ meal, loading, isSaved, onToggleSave, onClose }) {
  useEffect(() => {
    function handleKey(e) {
      if (e.key === "Escape") onClose();
    }
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [onClose]);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  return (
    <dialog className={styles.backdrop} open aria-modal="true">
      <button
        type="button"
        className={styles.backdropDismiss}
        onClick={onClose}
        aria-label="Close modal"
        tabIndex={-1}
      />
      <div className={styles.modal}>
        <button
          type="button"
          className={styles.closeBtn}
          onClick={onClose}
          aria-label="Close modal"
        >
          &#x2715;
        </button>

        {loading ? (
          <div className={styles.spinner}>
            <div className={styles.spinnerRing} />
            <p>Loading recipe details…</p>
          </div>
        ) : meal ? (
          <ModalContent
            key={meal.idMeal}
            meal={meal}
            isSaved={isSaved}
            onToggleSave={onToggleSave}
          />
        ) : (
          <p className={styles.errMsg}>Could not load recipe. Try again.</p>
        )}
      </div>
    </dialog>
  );
}

function ModalContent({ meal, isSaved, onToggleSave }) {
  const [checkedItems, setCheckedItems] = useState(() => new Set());
  const ingredients = getIngredients(meal);
  const steps = getSteps(meal.strInstructions);
  const ytId = meal.strYoutube ? getYouTubeId(meal.strYoutube) : null;

  function toggleIngredient(index) {
    setCheckedItems((prev) => {
      const next = new Set(prev);
      if (next.has(index)) next.delete(index);
      else next.add(index);
      return next;
    });
  }

  return (
    <>
      <div className={styles.top}>
        <img
          className={styles.heroImg}
          src={meal.strMealThumb}
          alt={meal.strMeal}
        />
        <div className={styles.info}>
          <div className={styles.badges}>
            {meal.strArea && (
              <span className={`${styles.badge} ${styles.badgeAccent}`}>
                {meal.strArea}
              </span>
            )}
            {meal.strCategory && (
              <span className={styles.badge}>{meal.strCategory}</span>
            )}
          </div>
          <h2 className={styles.title}>{meal.strMeal}</h2>
          <p className={styles.ingCount}>
            {ingredients.length} ingredients &middot; {steps.length} steps
          </p>

          <div className={styles.links}>
            <button
              type="button"
              className={`${styles.saveAction} ${isSaved ? styles.saveActive : ""}`}
              onClick={() => onToggleSave(meal)}
            >
              {isSaved ? "Saved in Favorites" : "Save Recipe"}
            </button>

            {meal.strSource && (
              <a
                href={meal.strSource}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.link}
              >
                Original Source
              </a>
            )}
            {meal.strYoutube && (
              <a
                href={meal.strYoutube}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.link}
              >
                YouTube
              </a>
            )}
          </div>
        </div>
      </div>

      <div className={styles.body}>
        <section className={styles.section}>
          <h3 className={styles.sectionTitle}>
            <span>Ingredients</span>
            <span className={styles.sectionHint}>Click any item to check off</span>
          </h3>
          <ul className={styles.ingGrid}>
            {ingredients.map(({ name, measure }, idx) => {
              const checked = checkedItems.has(idx);
              return (
                <li key={`${name}-${idx}`}>
                  <button
                    type="button"
                    className={`${styles.ingItem} ${
                      checked ? styles.ingChecked : ""
                    }`}
                    onClick={() => toggleIngredient(idx)}
                  >
                    <img
                      className={styles.ingImg}
                      src={`https://www.themealdb.com/images/ingredients/${encodeURIComponent(
                        name
                      )}-Small.png`}
                      alt={name}
                      onError={(e) => {
                        e.currentTarget.style.visibility = "hidden";
                      }}
                    />
                    <div className={styles.ingText}>
                      <p className={styles.ingName}>{name}</p>
                      {measure && <p className={styles.ingMeasure}>{measure}</p>}
                    </div>
                  </button>
                </li>
              );
            })}
          </ul>
        </section>

        <section className={styles.section}>
          <h3 className={styles.sectionTitle}>Instructions</h3>
          {steps.length > 0 ? (
            <ol className={styles.steps}>
              {steps.map((step, i) => (
                <li key={i} className={styles.step}>
                  <span className={styles.stepNum}>{i + 1}</span>
                  <p className={styles.stepText}>{step}</p>
                </li>
              ))}
            </ol>
          ) : (
            <p className={styles.noData}>Instructions not available.</p>
          )}
        </section>

        {ytId && (
          <section className={styles.section}>
            <h3 className={styles.sectionTitle}>Video Tutorial</h3>
            <div className={styles.videoWrap}>
              <iframe
                src={`https://www.youtube.com/embed/${ytId}`}
                title={`${meal.strMeal} video`}
                allowFullScreen
              />
            </div>
          </section>
        )}
      </div>
    </>
  );
}
