'use client';
import { useState, useEffect, useCallback } from 'react';
import { Movie } from '@/lib/tmdb';

const KEY = 'cinephilia_favorites';

export function useFavorites() {
  const [favorites, setFavorites] = useState<Movie[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) setFavorites(JSON.parse(raw));
    } catch { }
    setLoaded(true);
  }, []);

  const save = useCallback((next: Movie[]) => {
    setFavorites(next);
    try { localStorage.setItem(KEY, JSON.stringify(next)); } catch { }
  }, []);

  const addFavorite = useCallback((movie: Movie) => {
    setFavorites(prev => {
      if (prev.find(m => m.id === movie.id)) return prev;
      const next = [...prev, movie];
      try { localStorage.setItem(KEY, JSON.stringify(next)); } catch { }
      return next;
    });
  }, []);

  const removeFavorite = useCallback((id: number) => {
    setFavorites(prev => {
      const next = prev.filter(m => m.id !== id);
      try { localStorage.setItem(KEY, JSON.stringify(next)); } catch { }
      return next;
    });
  }, []);

  const isFavorite = useCallback((id: number) => {
    return favorites.some(m => m.id === id);
  }, [favorites]);

  return { favorites, addFavorite, removeFavorite, isFavorite, loaded };
}
