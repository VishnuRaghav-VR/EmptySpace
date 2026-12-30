const WISHLIST_KEY = "emptyspace:wishlist";

export function readWishlist() {
  try {
    const raw = localStorage.getItem(WISHLIST_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.map(String) : [];
  } catch {
    return [];
  }
}

export function isWishlisted(id) {
  return readWishlist().includes(String(id));
}

export function toggleWishlist(id) {
  const key = String(id);
  const list = readWishlist();
  const exists = list.includes(key);
  const updated = exists ? list.filter((item) => item !== key) : [...list, key];
  try {
    localStorage.setItem(WISHLIST_KEY, JSON.stringify(updated));
  } catch {
    /* storage can be unavailable in private mode — the UI still toggles */
  }
  return !exists;
}
