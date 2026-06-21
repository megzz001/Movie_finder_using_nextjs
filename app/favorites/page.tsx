'use client';
import { useState } from 'react';
import { Heart, Film } from 'lucide-react';
import Link from 'next/link';
import { useFavorites } from '@/hooks/useFavorites';
import MovieCard from '@/components/MovieCard';
import MovieModal from '@/components/MovieModal';
import { Movie } from '@/lib/tmdb';

export default function FavoritesPage() {
  const { favorites, loaded } = useFavorites();
  const [selected, setSelected] = useState<Movie | null>(null);

  if (!loaded) {
    return (
      <main className="min-h-screen pt-24 pb-16 px-5 md:px-16 max-w-7xl mx-auto flex items-center justify-center">
        <div className="w-8 h-8 spinner" />
      </main>
    );
  }

  return (
    <main className="min-h-screen pt-24 pb-16 px-5 md:px-16 max-w-7xl mx-auto">
      <div className="mb-10">
        <span className="text-xs font-mono text-[#e50914] uppercase tracking-widest">Personal Library</span>
        <h1 className="text-3xl md:text-5xl font-black text-[#e5e2e1] mt-1 tracking-tight">Your Favorites</h1>
        {favorites.length > 0 && (
          <p className="text-[#af8782] font-mono text-sm mt-2">{favorites.length} film{favorites.length !== 1 ? 's' : ''} saved</p>
        )}
      </div>

      {favorites.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-28 text-center">
          <div className="relative mb-6">
            <Film size={96} className="text-[#2a2a2a]" />
            <Heart size={36} className="text-[#e50914] absolute bottom-0 right-0 animate-pulse" />
          </div>
          <h2 className="text-xl font-bold text-[#e5e2e1] mb-3">Your screen is quiet</h2>
          <p className="text-[#af8782] text-sm max-w-xs mb-8">
            No favorites saved yet. Browse movies and tap the heart to add them here.
          </p>
          <Link
            href="/"
            className="px-7 py-3 bg-[#e50914] text-white rounded-full font-semibold text-sm hover:bg-[#c0000c] transition-all active:scale-95 shadow-lg shadow-red-900/30"
          >
            Start Browsing
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-5 fade-in">
          {favorites.map(movie => (
            <MovieCard key={movie.id} movie={movie} onClick={setSelected} />
          ))}
        </div>
      )}

      {selected && <MovieModal movie={selected} onClose={() => setSelected(null)} />}
    </main>
  );
}
