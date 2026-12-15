import { useState, useEffect, useCallback, useMemo, useRef } from "react";
import Navbar from "./components/Navbar";
import SearchBar from "./components/SearchBar";
import RecipeGrid from "./components/RecipeGrid";
import Modal from "./components/Modal";
import AuthModal from "./components/AuthModal";
import Footer from "./components/Footer";
import {
  fetchBySearch,
  fetchByArea,
  fetchByCategory,
  fetchPopularCategories,
  fetchRandom,
  fetchById,
} from "./api";
import {
  loadFavorites,
  saveFavorites,
  loadRecentSearches,
  addRecentSearch,
  clearRecentSearches,
  loadSessionUser,
  logoutLocalUser,
} from "./storage";
import "./App.css";

const FALLBACK_POPULAR = [
  "Chicken",
  "Beef",
  "Seafood",
  "Vegetarian",
  "Pasta",
  "Dessert",
  "Breakfast",
];

export default function App() {
  const [meals, setMeals] = useState(null);
  const [loading, setLoading] = useState(true);
  const [inputValue, setInputValue] = useState("");
  const [query, setQuery] = useState("");
  const [activeArea, setActiveArea] = useState("All");
  const [activeCategory, setActiveCategory] = useState("");
  const [popularCategories, setPopularCategories] = useState(FALLBACK_POPULAR);
  const [resultLabel, setResultLabel] = useState("Indian Cuisine");
  const [error, setError] = useState("");

  const [favorites, setFavorites] = useState(() => loadFavorites());
  const [recentSearches, setRecentSearches] = useState(() => loadRecentSearches());
  const [showSaved, setShowSaved] = useState(false);

  const [user, setUser] = useState(() => loadSessionUser());
  const [authModalOpen, setAuthModalOpen] = useState(false);

  const [modalOpen, setModalOpen] = useState(false);
  const [modalMeal, setModalMeal] = useState(null);
  const [modalLoading, setModalLoading] = useState(false);

  const requestRef = useRef(0);

  const savedIds = useMemo(
    () => new Set(favorites.map((m) => m.idMeal)),
    [favorites]
  );

  useEffect(() => {
    saveFavorites(favorites);
  }, [favorites]);

  const loadFeatured = useCallback(async () => {
    const reqId = ++requestRef.current;
    setLoading(true);
    setError("");
    setShowSaved(false);
    setActiveArea("All");
    setActiveCategory("");
    setInputValue("");
    setQuery("");

    try {
      const list = await fetchByArea("Indian");
      if (reqId !== requestRef.current) return;
      setMeals(list);
      setResultLabel("Indian Cuisine");
    } catch {
      if (reqId !== requestRef.current) return;
      setError("Could not load recipes. Please check your connection.");
      setMeals([]);
    } finally {
      if (reqId === requestRef.current) setLoading(false);
    }
  }, []);

  useEffect(() => {
    let ignore = false;

    fetchPopularCategories().then((cats) => {
      if (ignore || !cats.length) return;
      setPopularCategories(cats.slice(0, 8));
    });

    fetchByArea("Indian")
      .then((list) => {
        if (ignore) return;
        setMeals(list);
        setResultLabel("Indian Cuisine");
        setLoading(false);
      })
      .catch(() => {
        if (ignore) return;
        setError("Could not load recipes. Please check your connection.");
        setMeals([]);
        setLoading(false);
      });

    return () => {
      ignore = true;
    };
  }, []);

  const handleSearch = useCallback(
    async (rawQuery, overrideArea = activeArea) => {
      const trimmed = rawQuery.trim();
      setShowSaved(false);
      setActiveCategory("");
      setQuery(trimmed);

      if (!trimmed && overrideArea === "All") {
        loadFeatured();
        return;
      }

      const reqId = ++requestRef.current;
      setLoading(true);
      setError("");

      if (trimmed) {
        setRecentSearches(addRecentSearch(trimmed));
      }

      try {
        const list = trimmed
          ? await fetchBySearch(trimmed, overrideArea)
          : await fetchByArea(overrideArea);
        if (reqId !== requestRef.current) return;

        setMeals(list);
        if (trimmed && overrideArea !== "All") {
          setResultLabel(`"${trimmed}" in ${overrideArea}`);
        } else if (trimmed) {
          setResultLabel(`"${trimmed}"`);
        } else {
          setResultLabel(`${overrideArea} Cuisine`);
        }
      } catch {
        if (reqId !== requestRef.current) return;
        setError("Something went wrong. Please check your connection.");
        setMeals([]);
      } finally {
        if (reqId === requestRef.current) setLoading(false);
      }
    },
    [activeArea, loadFeatured]
  );

  const handleSelectArea = useCallback(
    async (area) => {
      setShowSaved(false);
      setActiveCategory("");
      setActiveArea(area);

      if (query.trim()) {
        await handleSearch(query, area);
        return;
      }

      if (area === "All") {
        await loadFeatured();
        return;
      }

      const reqId = ++requestRef.current;
      setLoading(true);
      setError("");

      try {
        const list = await fetchByArea(area);
        if (reqId !== requestRef.current) return;
        setMeals(list);
        setResultLabel(`${area} Cuisine`);
      } catch {
        if (reqId !== requestRef.current) return;
        setError("Could not load cuisine recipes. Please try again.");
        setMeals([]);
      } finally {
        if (reqId === requestRef.current) setLoading(false);
      }
    },
    [query, handleSearch, loadFeatured]
  );

  const handleSelectCategory = useCallback(async (category) => {
    const reqId = ++requestRef.current;
    setShowSaved(false);
    setActiveArea("All");
    setActiveCategory(category);
    setInputValue("");
    setQuery("");
    setLoading(true);
    setError("");

    try {
      const list = await fetchByCategory(category);
      if (reqId !== requestRef.current) return;
      setMeals(list);
      setResultLabel(`${category} · Popular`);
    } catch {
      if (reqId !== requestRef.current) return;
      setError("Could not load popular recipes. Please try again.");
      setMeals([]);
    } finally {
      if (reqId === requestRef.current) setLoading(false);
    }
  }, []);

  const handleSelectRecent = useCallback(
    (term) => {
      setActiveArea("All");
      setInputValue(term);
      handleSearch(term, "All");
    },
    [handleSearch]
  );

  const handleRandom = useCallback(async () => {
    const reqId = ++requestRef.current;
    setShowSaved(false);
    setActiveCategory("");
    setLoading(true);
    setError("");
    setInputValue("");
    setQuery("");

    try {
      const list = await fetchRandom(activeArea);
      if (reqId !== requestRef.current) return;
      setMeals(list);
      const areaNote = activeArea !== "All" ? `${activeArea} · ` : "";
      setResultLabel(
        list[0] ? `Random · ${areaNote}${list[0].strMeal}` : "Random pick"
      );
    } catch {
      if (reqId !== requestRef.current) return;
      setError("Could not fetch a random recipe. Try again.");
    } finally {
      if (reqId === requestRef.current) setLoading(false);
    }
  }, [activeArea]);

  const handleToggleSave = useCallback(
    async (meal) => {
      if (!meal?.idMeal) return;

      if (savedIds.has(meal.idMeal)) {
        setFavorites((prev) => prev.filter((item) => item.idMeal !== meal.idMeal));
        return;
      }

      setFavorites((prev) => [meal, ...prev]);

      if (!meal.strInstructions) {
        try {
          const full = await fetchById(meal.idMeal);
          if (full) {
            setFavorites((prev) =>
              prev.map((item) => (item.idMeal === meal.idMeal ? full : item))
            );
          }
        } catch {
          // Keep lightweight entry if offline
        }
      }
    },
    [savedIds]
  );

  const handleCardClick = useCallback(
    async (id) => {
      setModalOpen(true);
      setError("");

      const savedFull = favorites.find(
        (m) => m.idMeal === id && m.strInstructions
      );
      if (savedFull) {
        setModalMeal(savedFull);
        setModalLoading(false);
        return;
      }

      setModalMeal(null);
      setModalLoading(true);

      try {
        const fullMeal = await fetchById(id);
        setModalMeal(fullMeal);
      } catch {
        setModalMeal(null);
      } finally {
        setModalLoading(false);
      }
    },
    [favorites]
  );

  const handleCloseModal = useCallback(() => {
    setModalOpen(false);
    setModalMeal(null);
  }, []);

  const handleClearRecent = useCallback(() => {
    setRecentSearches(clearRecentSearches());
  }, []);

  const handleLogout = useCallback(() => {
    logoutLocalUser();
    setUser(null);
  }, []);

  const displayedMeals = showSaved ? favorites : meals;
  const displayedLabel = showSaved ? "Saved Recipes" : resultLabel;
  const emptyMessage = showSaved
    ? "No saved recipes yet. Click the bookmark icon on any recipe to save it."
    : `No recipes found${query ? ` for "${query}"` : ""}${
        activeArea !== "All" ? ` in ${activeArea} cuisine` : ""
      }.`;

  return (
    <>
      <Navbar
        onReset={loadFeatured}
        onRandom={handleRandom}
        showSaved={showSaved}
        onToggleSaved={() => setShowSaved((prev) => !prev)}
        savedCount={favorites.length}
        user={user}
        onOpenAuth={() => setAuthModalOpen(true)}
        onLogout={handleLogout}
      />

      <SearchBar
        inputValue={inputValue}
        onInputChange={setInputValue}
        activeArea={activeArea}
        activeCategory={activeCategory}
        popularCategories={popularCategories}
        recentSearches={recentSearches}
        onSearch={(q) => {
          setInputValue(q);
          handleSearch(q, activeArea);
        }}
        onSelectArea={handleSelectArea}
        onSelectCategory={handleSelectCategory}
        onSelectRecent={handleSelectRecent}
        onClearRecent={handleClearRecent}
      />

      <main className="main">
        <div className="container">
          {error && <p className="error-msg">{error}</p>}

          <RecipeGrid
            meals={displayedMeals}
            loading={!showSaved && loading}
            label={displayedLabel}
            emptyMessage={emptyMessage}
            showFallbackAll={!showSaved && activeArea !== "All" && !!query.trim()}
            onFallbackAll={() => {
              setActiveArea("All");
              handleSearch(query, "All");
            }}
            savedIds={savedIds}
            onCardClick={handleCardClick}
            onToggleSave={handleToggleSave}
          />
        </div>
      </main>

      <Footer
        onSelectCuisine={(area) => {
          window.scrollTo({ top: 0, behavior: "smooth" });
          setQuery("");
          setInputValue("");
          handleSelectArea(area);
        }}
        onOpenSaved={() => {
          window.scrollTo({ top: 0, behavior: "smooth" });
          setShowSaved(true);
        }}
        onOpenLogin={() => setAuthModalOpen(true)}
      />

      {modalOpen && (
        <Modal
          meal={modalMeal}
          loading={modalLoading}
          isSaved={modalMeal ? savedIds.has(modalMeal.idMeal) : false}
          onToggleSave={handleToggleSave}
          onClose={handleCloseModal}
        />
      )}

      {authModalOpen && (
        <AuthModal
          onSuccess={(loggedInUser) => {
            setUser(loggedInUser);
            setAuthModalOpen(false);
          }}
          onClose={() => setAuthModalOpen(false)}
        />
      )}
    </>
  );
}
