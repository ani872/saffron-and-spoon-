export const API_BASE = "https://www.themealdb.com/api/json/v1/1";

// TheMealDB stores Indian as "India" and American as "United States"
const AREA_ALIASES = {
  indian: ["India", "Indian"],
  india: ["India", "Indian"],
  american: ["United States", "American"],
  usa: ["United States", "American"],
  "united states": ["United States", "American"],
  british: ["United Kingdom", "British"],
  uk: ["United Kingdom", "British"],
  "united kingdom": ["United Kingdom", "British"],
};

const DISPLAY_AREA_MAP = {
  india: "Indian",
  "united states": "American",
  "united kingdom": "British",
};

const DEFAULT_AREAS = [
  "Indian",
  "Italian",
  "Chinese",
  "Mexican",
  "Japanese",
  "Thai",
  "American",
  "British",
  "French",
  "Bangladeshi",
  "Canadian",
  "Spanish",
  "Greek",
  "Turkish",
  "Vietnamese",
  "Moroccan",
  "Korean",
];

const DEFAULT_CATEGORIES = [
  "Chicken",
  "Beef",
  "Seafood",
  "Vegetarian",
  "Pasta",
  "Dessert",
  "Breakfast",
];

// In-memory runtime caches to avoid redundant network requests
const searchCache = new Map();
const areaCache = new Map();
const categoryCache = new Map();
const detailCache = new Map();
let cachedAreas = null;
let cachedCategories = null;

async function fetchJson(url) {
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`Request failed (${res.status})`);
  }
  return res.json();
}

export function normalizeAreaLabel(area) {
  if (!area) return "";
  return DISPLAY_AREA_MAP[area.toLowerCase()] || area;
}

function getAreaQueryNames(area) {
  if (!area) return [];
  return AREA_ALIASES[area.toLowerCase()] || [area];
}

function matchesArea(mealArea, targetArea) {
  if (!mealArea || !targetArea) return false;
  const targets = getAreaQueryNames(targetArea).map((a) => a.toLowerCase());
  targets.push(targetArea.toLowerCase());
  return targets.includes(mealArea.toLowerCase());
}

export async function fetchAreas() {
  if (cachedAreas) return cachedAreas;
  try {
    const data = await fetchJson(`${API_BASE}/list.php?a=list`);
    const list = (data.meals ?? [])
      .map((item) => item.strArea?.trim())
      .filter(Boolean);
    cachedAreas = list.length > 0 ? list : DEFAULT_AREAS;
  } catch {
    cachedAreas = DEFAULT_AREAS;
  }
  return cachedAreas;
}

export async function fetchPopularCategories() {
  if (cachedCategories) return cachedCategories;
  try {
    const data = await fetchJson(`${API_BASE}/categories.php`);
    const list = (data.categories ?? [])
      .map((item) => item.strCategory?.trim())
      .filter((name) => name && name !== "Miscellaneous");
    cachedCategories = list.length > 0 ? list : DEFAULT_CATEGORIES;
  } catch {
    cachedCategories = DEFAULT_CATEGORIES;
  }
  return cachedCategories;
}

export async function fetchByCategory(category) {
  if (!category) return [];
  const key = category.toLowerCase();
  if (categoryCache.has(key)) return categoryCache.get(key);

  const data = await fetchJson(
    `${API_BASE}/filter.php?c=${encodeURIComponent(category)}`
  );
  const meals = (data.meals ?? []).map((meal) => ({
    ...meal,
    strCategory: meal.strCategory || category,
  }));

  categoryCache.set(key, meals);
  return meals;
}

export async function fetchByArea(area) {
  if (!area || area === "All") return [];
  const key = area.toLowerCase();
  if (areaCache.has(key)) return areaCache.get(key);

  const queryNames = getAreaQueryNames(area);
  const responses = await Promise.all(
    queryNames.map((qName) =>
      fetchJson(`${API_BASE}/filter.php?a=${encodeURIComponent(qName)}`).catch(
        () => ({ meals: [] })
      )
    )
  );

  const displayArea = normalizeAreaLabel(area);
  const combined = responses.flatMap((data) =>
    (data.meals ?? []).map((meal) => ({
      ...meal,
      strArea: normalizeAreaLabel(meal.strArea) || displayArea,
    }))
  );

  const meals = deduplicateMeals(combined);
  areaCache.set(key, meals);
  return meals;
}

export async function fetchBySearch(query, activeArea = "All") {
  const trimmed = query.trim();
  if (!trimmed) {
    if (activeArea && activeArea !== "All") {
      return fetchByArea(activeArea);
    }
    return [];
  }

  const cacheKey = `${activeArea.toLowerCase()}::${trimmed.toLowerCase()}`;
  if (searchCache.has(cacheKey)) return searchCache.get(cacheKey);

  if (activeArea && activeArea !== "All") {
    const [nameData, areaMeals] = await Promise.all([
      fetchJson(`${API_BASE}/search.php?s=${encodeURIComponent(trimmed)}`),
      fetchByArea(activeArea),
    ]);

    const lowerQuery = trimmed.toLowerCase();
    const matchedFromName = (nameData.meals ?? [])
      .filter((m) => matchesArea(m.strArea, activeArea))
      .map((m) => ({ ...m, strArea: normalizeAreaLabel(m.strArea) }));
    const matchedFromArea = areaMeals.filter((m) =>
      m.strMeal.toLowerCase().includes(lowerQuery)
    );

    const merged = deduplicateMeals([...matchedFromName, ...matchedFromArea]);
    searchCache.set(cacheKey, merged);
    return merged;
  }

  // Global search: match dish name, cuisine name, and category name
  const [areas, categories] = await Promise.all([
    fetchAreas(),
    fetchPopularCategories(),
  ]);
  const lower = trimmed.toLowerCase();
  const matchedArea =
    AREA_ALIASES[lower]?.[0] ||
    areas.find((a) => a.toLowerCase() === lower);
  const matchedCategory = categories.find((c) => c.toLowerCase() === lower);

  const [nameResult, areaResult, categoryResult] = await Promise.all([
    fetchJson(`${API_BASE}/search.php?s=${encodeURIComponent(trimmed)}`),
    matchedArea
      ? fetchByArea(AREA_ALIASES[lower] ? trimmed : matchedArea)
      : Promise.resolve([]),
    matchedCategory ? fetchByCategory(matchedCategory) : Promise.resolve([]),
  ]);

  const nameMeals = (nameResult?.meals ?? []).map((m) => ({
    ...m,
    strArea: normalizeAreaLabel(m.strArea),
  }));

  const merged = deduplicateMeals([
    ...areaResult,
    ...categoryResult,
    ...nameMeals,
  ]);
  searchCache.set(cacheKey, merged);
  return merged;
}

export async function fetchRandom(activeArea = "All") {
  if (activeArea && activeArea !== "All") {
    const areaMeals = await fetchByArea(activeArea);
    if (areaMeals.length > 0) {
      const pick = areaMeals[Math.floor(Math.random() * areaMeals.length)];
      const fullMeal = await fetchById(pick.idMeal);
      return fullMeal ? [fullMeal] : [pick];
    }
  }

  const data = await fetchJson(`${API_BASE}/random.php`);
  const meal = data.meals?.[0]
    ? {
        ...data.meals[0],
        strArea: normalizeAreaLabel(data.meals[0].strArea),
      }
    : null;
  if (meal) {
    detailCache.set(meal.idMeal, meal);
    return [meal];
  }
  return [];
}

export async function fetchById(id) {
  if (detailCache.has(id)) return detailCache.get(id);

  const data = await fetchJson(`${API_BASE}/lookup.php?i=${encodeURIComponent(id)}`);
  const raw = data.meals?.[0] ?? null;
  const meal = raw
    ? { ...raw, strArea: normalizeAreaLabel(raw.strArea) }
    : null;
  if (meal) {
    detailCache.set(id, meal);
  }
  return meal;
}

function deduplicateMeals(list) {
  const seen = new Map();
  for (const meal of list) {
    if (!meal?.idMeal) continue;
    const existing = seen.get(meal.idMeal);
    if (!existing || (!existing.strCategory && meal.strCategory)) {
      seen.set(meal.idMeal, meal);
    }
  }
  return Array.from(seen.values());
}

export function getIngredients(meal) {
  const list = [];
  for (let i = 1; i <= 20; i++) {
    const name = meal[`strIngredient${i}`]?.trim();
    const measure = meal[`strMeasure${i}`]?.trim();
    if (name) {
      list.push({ name, measure: measure || "" });
    } else {
      break;
    }
  }
  return list;
}

export function getSteps(instructions) {
  if (!instructions) return [];
  const lines = instructions
    .split(/\r?\n/)
    .map((s) => s.replace(/^(step\s*\d+[:.)-]\s*|\d+[.)]\s+)/i, "").trim())
    .filter((s) => s.length > 8);

  if (lines.length > 0) return lines;
  return instructions.trim() ? [instructions.trim()] : [];
}

export function getYouTubeId(url) {
  try {
    return new URL(url).searchParams.get("v");
  } catch {
    return null;
  }
}
