import { useCallback, useEffect, useState } from "react";

const STORAGE_KEY = "neon-nights:saved-shows";

function readStoredIds(): number[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as number[]) : [];
  } catch {
    return [];
  }
}

export function useFavorites() {
  const [savedIds, setSavedIds] = useState<number[]>(() => readStoredIds());

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(savedIds));
  }, [savedIds]);

  const isSaved = useCallback((id: number) => savedIds.includes(id), [savedIds]);

  const toggleSaved = useCallback((id: number) => {
    setSavedIds((prev) => (prev.includes(id) ? prev.filter((existing) => existing !== id) : [...prev, id]));
  }, []);

  return { savedIds, isSaved, toggleSaved };
}
