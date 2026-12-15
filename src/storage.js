const FAVORITES_KEY = "recipe_finder_favorites";
const RECENT_KEY = "recipe_finder_recent_searches";
const USERS_KEY = "recipe_finder_users";
const SESSION_KEY = "recipe_finder_session";
const MAX_RECENT = 6;

export function loadFavorites() {
  try {
    const raw = localStorage.getItem(FAVORITES_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveFavorites(favorites) {
  try {
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
  } catch {
    // Ignore storage quota or private-mode errors
  }
}

export function loadRecentSearches() {
  try {
    const raw = localStorage.getItem(RECENT_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function addRecentSearch(query) {
  const normalized = query.trim();
  if (!normalized) return loadRecentSearches();

  const existing = loadRecentSearches().filter(
    (item) => item.toLowerCase() !== normalized.toLowerCase()
  );
  const updated = [normalized, ...existing].slice(0, MAX_RECENT);

  try {
    localStorage.setItem(RECENT_KEY, JSON.stringify(updated));
  } catch {
    // Ignore storage errors
  }
  return updated;
}

export function clearRecentSearches() {
  try {
    localStorage.removeItem(RECENT_KEY);
  } catch {
    // Ignore storage errors
  }
  return [];
}

// ── Local Client-Side Auth (persisted in localStorage) ─────
function loadUsers() {
  try {
    const raw = localStorage.getItem(USERS_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveUsers(users) {
  try {
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
  } catch {
    // Ignore storage errors
  }
}

export function loadSessionUser() {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    const parsed = raw ? JSON.parse(raw) : null;
    return parsed && parsed.email ? parsed : null;
  } catch {
    return null;
  }
}

function saveSessionUser(user) {
  try {
    if (user) {
      localStorage.setItem(
        SESSION_KEY,
        JSON.stringify({ name: user.name, email: user.email })
      );
    } else {
      localStorage.removeItem(SESSION_KEY);
    }
  } catch {
    // Ignore storage errors
  }
}

export function registerLocalUser({ name, email, password }) {
  const cleanName = name.trim();
  const cleanEmail = email.trim().toLowerCase();
  if (!cleanName || !cleanEmail || password.length < 4) {
    return { ok: false, error: "Please fill all fields (password min 4 chars)." };
  }

  const users = loadUsers();
  if (users.some((u) => u.email === cleanEmail)) {
    return { ok: false, error: "An account with this email already exists." };
  }

  const newUser = { name: cleanName, email: cleanEmail, password };
  saveUsers([...users, newUser]);
  saveSessionUser(newUser);
  return { ok: true, user: { name: cleanName, email: cleanEmail } };
}

export function loginLocalUser({ email, password }) {
  const cleanEmail = email.trim().toLowerCase();
  if (!cleanEmail || !password) {
    return { ok: false, error: "Please enter both email and password." };
  }

  const users = loadUsers();
  const matched = users.find(
    (u) => u.email === cleanEmail && u.password === password
  );

  if (!matched) {
    return { ok: false, error: "Invalid email or password. Try signing up first." };
  }

  saveSessionUser(matched);
  return { ok: true, user: { name: matched.name, email: matched.email } };
}

export function logoutLocalUser() {
  saveSessionUser(null);
}
