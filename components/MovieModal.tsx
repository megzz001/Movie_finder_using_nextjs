'use client';
import { useEffect, useState } from 'react';
import Image from 'next/image';
import { X, Heart, Star, Clock, Calendar, Film } from 'lucide-react';
import { Movie, getMovieDetails, backdropUrl, posterUrl } from '@/lib/tmdb';
import { useFavorites } from '@/hooks/useFavorites';

interface Props {
  movie: Movie;
  onClose: () => void;
}

export default function MovieModal({ movie, onClose }: Props) {
  const [details, setDetails] = useState<Movie | null>(null);
  const [loading, setLoading] = useState(true);
  const { isFavorite, addFavorite, removeFavorite } = useFavorites();
  const fav = isFavorite(movie.id);

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    getMovieDetails(movie.id)
      .then(setDetails)
      .catch(() => setDetails(movie))
      .finally(() => setLoading(false));
    return () => { document.body.style.overflow = ''; };
  }, [movie]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const data = details ?? movie;
  const backdrop = backdropUrl(data.backdrop_path);
  const poster = posterUrl(data.poster_path, 'w500');
  const year = data.release_date?.slice(0, 4) ?? '—';

  function toggleFav() {
    fav ? removeFavorite(data.id) : addFavorite(data);
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4"
      onClick={onClose}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" />

      {/* Modal */}
      <div
        className="relative w-full sm:max-w-3xl bg-[#131313] rounded-t-2xl sm:rounded-2xl border border-white/10 overflow-hidden max-h-[90vh] overflow-y-auto fade-in"
        onClick={e => e.stopPropagation()}
      >
        {/* Backdrop image */}
        <div className="relative h-52 sm:h-72 overflow-hidden">
          {backdrop ? (
            <Image src={backdrop} alt="" fill className="object-cover" priority />
          ) : (
            <div className="absolute inset-0 bg-gradient-to-br from-[#e50914]/20 to-[#131313]" />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-[#131313] via-black/30 to-transparent" />

          {/* Close */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-9 h-9 rounded-full glass flex items-center justify-center hover:bg-white/20 transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        {/* Content */}
        <div className="px-5 sm:px-8 pb-8 -mt-16 relative">
          <div className="flex gap-5 items-end">
            {/* Poster */}
            <div className="shrink-0 w-24 sm:w-36 aspect-[2/3] rounded-xl overflow-hidden border border-white/10 shadow-2xl bg-[#1c1b1b]">
              {poster && (
                <Image src={poster} alt={data.title} width={144} height={216} className="object-cover w-full h-full" />
              )}
            </div>

            <div className="flex-1 pb-1">
              <div className="flex items-center gap-2 mb-2">
                <span className="flex items-center gap-1 bg-[#fabd00] text-black px-2 py-0.5 rounded text-xs font-bold">
                  <Star size={11} fill="currentColor" />
                  {data.vote_average.toFixed(1)}
                </span>
                {data.status && (
                  <span className="text-xs font-mono text-[#af8782] bg-[#1c1b1b] border border-white/10 px-2 py-0.5 rounded">
                    {data.status}
                  </span>
                )}
              </div>
              <h2 className="text-xl sm:text-3xl font-bold text-[#e5e2e1] leading-tight">{data.title}</h2>
              {data.tagline && (
                <p className="text-sm text-[#e50914] mt-1 italic">{data.tagline}</p>
              )}
            </div>
          </div>

          {/* Meta row */}
          <div className="flex flex-wrap gap-4 mt-5 text-xs font-mono text-[#af8782]">
            <span className="flex items-center gap-1.5"><Calendar size={13} />{year}</span>
            {data.runtime ? (
              <span className="flex items-center gap-1.5"><Clock size={13} />{Math.floor(data.runtime / 60)}h {data.runtime % 60}m</span>
            ) : null}
            {data.genres?.length ? (
              <span className="flex items-center gap-1.5">
                <Film size={13} />
                {data.genres.map(g => g.name).join(' · ')}
              </span>
            ) : null}
          </div>

          {/* Genres pills */}
          {data.genres?.length ? (
            <div className="flex flex-wrap gap-2 mt-4">
              {data.genres.map(g => (
                <span key={g.id} className="px-3 py-1 rounded-full border border-[#5e3f3b] text-[#e9bcb6] text-xs font-mono uppercase tracking-wide">
                  {g.name}
                </span>
              ))}
            </div>
          ) : null}

          {/* Overview */}
          <div className="mt-6">
            <h3 className="text-xs font-mono uppercase tracking-widest text-[#e50914] mb-3">Overview</h3>
            {loading ? (
              <div className="space-y-2">
                <div className="h-3 bg-[#1c1b1b] rounded animate-pulse w-full" />
                <div className="h-3 bg-[#1c1b1b] rounded animate-pulse w-5/6" />
                <div className="h-3 bg-[#1c1b1b] rounded animate-pulse w-4/6" />
              </div>
            ) : (
              <p className="text-[#e9bcb6] text-sm leading-relaxed">{data.overview || 'No overview available.'}</p>
            )}
          </div>

          {/* Actions */}
          <div className="flex gap-3 mt-8">
            <button
              onClick={toggleFav}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all active:scale-95 ${fav
                ? 'bg-[#e50914] text-white shadow-lg shadow-red-900/30'
                : 'border border-white/15 text-[#e5e2e1] hover:border-[#e50914]/50 hover:text-[#e50914]'
                }`}
            >
              <Heart size={16} fill={fav ? 'currentColor' : 'none'} />
              {fav ? 'In Favorites' : 'Add to Favorites'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
