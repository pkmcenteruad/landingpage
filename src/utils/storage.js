// Helper aman baca/tulis localStorage
export function loadStorage(key, fallback) {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return fallback;
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    const value = JSON.parse(raw);
    return Array.isArray(fallback)
      ? (Array.isArray(value) ? value : fallback)
      : typeof value === typeof fallback
        ? value
        : fallback;
  } catch {
    return fallback;
  }
}

export function saveStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Abaikan jika kuota penuh atau diblokir browser
  }
}
