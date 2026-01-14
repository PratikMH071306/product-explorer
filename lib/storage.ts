export function getFavorites(): number[] {
  if (typeof window === "undefined") return [];
  return JSON.parse(localStorage.getItem("favorites") || "[]");
}

export function toggleFavorite(id: number) {
  const current = getFavorites();
  const updated = current.includes(id)
    ? current.filter((x) => x !== id)
    : [...current, id];

  localStorage.setItem("favorites", JSON.stringify(updated));
  return updated;
}
