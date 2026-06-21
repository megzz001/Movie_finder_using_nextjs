'use client';
import Image from 'next/image';
import { Heart, Star, ImageOff } from 'lucide-react';
import { Movie, posterUrl } from '@/lib/tmdb';
import { useFavorites } from '@/hooks/useFavorites';

interface Props {
  movie: Movie;
  onClick: (movie: Movie) => void;
}

export default function MovieCard({ movie, onClick }: Props) {
  const { isFavorite, addFavorite, removeFavorite } = useFavorites();
  const fav = isFavorite(movie.id);
  const poster = posterUrl(movie.poster_path, 'w342');
  const year = movie.release_date?.slice(0, 4) ?? '—';

  function toggleFav(e: React.MouseEvent) {
    e.stopPropagation();
    fav ? removeFavorite(movie.id) : addFavorite(movie);
  }

  return (
    <div
      className="card-hover group cursor-pointer flex flex-col gap-2"
      onClick={() => onClick(movie)}
    >
      <div className="relative aspect-[2/3] rounded-xl overflow-hidden bg-[#1c1b1b] border border-white/8">
        {poster ? (
          <Image
            src={poster}
            alt={movie.title}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 25vw, 16vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center text-[#353534]">
            <ImageOff size={40} />
          </div>
        )}

        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-3">
          <span className="text-xs font-mono tracking-wide text-white/90 uppercase">View Details</span>
        </div>

        {/* Rating badge */}
        <div className="absolute top-2 left-2 flex items-center gap-1 bg-[#fabd00] text-black px-2 py-0.5 rounded text-xs font-bold">
          <Star size={10} fill="currentColor" />
          {movie.vote_average.toFixed(1)}
        </div>

        {/* Fav button */}
        <button
          onClick={toggleFav}
          className={`absolute top-2 right-2 w-7 h-7 rounded-full flex items-center justify-center transition-all active:scale-90 ${fav ? 'bg-[#e50914] text-white' : 'bg-black/60 text-white/70 hover:text-white'
            }`}
          aria-label={fav ? 'Remove from favorites' : 'Add to favorites'}
        >
          <Heart size={13} fill={fav ? 'currentColor' : 'none'} />
        </button>
      </div>

      <div>
        <h3 className="text-sm font-semibold text-[#e5e2e1] truncate leading-snug">{movie.title}</h3>
        <p className="text-xs text-[#af8782] font-mono mt-0.5">{year}</p>
      </div>
    </div>
  );
}
