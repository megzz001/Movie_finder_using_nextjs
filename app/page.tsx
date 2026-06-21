'use client';
import { useState, useEffect, useCallback, useRef } from 'react';
import { Search, X, Film, Frown, AlertCircle, Loader2 } from 'lucide-react';
import { Movie, getPopularMovies, searchMovies } from '@/lib/tmdb';
import MovieCard from '@/components/MovieCard';
import MovieModal from '@/components/MovieModal';
import Pagination from '@/components/Pagination';

const PER_PAGE = 12;

export default function HomePage() {
  const [query, setQuery] = useState('');
  const [debouncedQuery, setDebouncedQuery] = useState('');
  const [movies, setMovies] = useState<Movie[]>([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selected, setSelected] = useState<Movie | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout>>(undefined);

  // Debounce search
  useEffect(() => {
    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      setDebouncedQuery(query);
      setPage(1);
    }, 400);
    return () => clearTimeout(timerRef.current);
  }, [query]);

  const fetchMovies = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      // TMDB returns 20 per page; we want 12.
      // We fetch page that covers our 12-item page.
      // Our page N covers items (N-1)*12+1 to N*12.
      // TMDB page covers items (P-1)*20+1 to P*20.
      const tmdbPage = Math.ceil((page * PER_PAGE) / 20);
      let data;
      if (debouncedQuery.trim()) {
        data = await searchMovies(debouncedQuery.trim(), tmdbPage);
      } else {
        data = await getPopularMovies(tmdbPage);
      }

      // Slice to exactly 12
      const allResults = data.results;
      const offset = ((page - 1) * PER_PAGE) % 20;
      const slice = allResults.slice(offset, offset + PER_PAGE);

      setMovies(slice);
      // totalPages based on total_results / 12
      const tp = Math.min(Math.ceil(data.total_results / PER_PAGE), 500);
      setTotalPages(tp);
    } catch (e) {
      setError('Something went wrong fetching movies. Please try again.');
    } finally {
      setLoading(false);
    }
  }, [debouncedQuery, page]);

  useEffect(() => {
    fetchMovies();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [fetchMovies]);

  return (
    <main className="min-h-screen pt-24 pb-16 px-5 md:px-16 max-w-7xl mx-auto">
      {/* Search bar */}
      <div className="mb-8">
        <div className="relative max-w-xl">
          <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#af8782]" />
          <input
            type="text"
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Search movies by title…"
            className="w-full bg-[#1c1b1b] border border-white/10 rounded-xl py-3 pl-11 pr-10 text-[#e5e2e1] placeholder:text-[#af8782]/60 text-sm focus:outline-none focus:border-[#e50914]/50 focus:ring-1 focus:ring-[#e50914]/20 transition-all font-mono"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-[#af8782] hover:text-[#e5e2e1] transition-colors"
            >
              <X size={16} />
            </button>
          )}
        </div>

        {/* Results info */}
        {!loading && !error && (
          <p className="text-xs font-mono text-[#af8782] mt-3">
            {debouncedQuery
              ? `Results for "${debouncedQuery}" — page ${page} of ${totalPages}`
              : `Popular movies — page ${page} of ${totalPages}`}
          </p>
        )}
      </div>

      {/* States */}
      {loading && (
        <div className="flex flex-col items-center justify-center py-32 gap-4">
          <Loader2 size={40} className="text-[#e50914] animate-spin" />
          <p className="text-[#af8782] font-mono text-sm">Fetching cinematic gold…</p>
        </div>
      )}

      {error && !loading && (
        <div className="flex flex-col items-center justify-center py-32 gap-4 text-center">
          <div className="p-4 rounded-full bg-[#93000a]/20 border border-[#e50914]/20">
            <AlertCircle size={36} className="text-[#e50914]" />
          </div>
          <h2 className="text-lg font-bold text-[#e5e2e1]">Projection Error</h2>
          <p className="text-[#af8782] text-sm max-w-sm">{error}</p>
          <button
            onClick={fetchMovies}
            className="mt-2 px-6 py-2.5 rounded-xl border-2 border-[#e50914] text-[#e50914] text-sm font-semibold hover:bg-[#e50914] hover:text-white transition-all active:scale-95"
          >
            Try Again
          </button>
        </div>
      )}

      {!loading && !error && movies.length === 0 && (
        <div className="flex flex-col items-center justify-center py-32 gap-4 text-center">
          <Frown size={64} className="text-[#353534]" />
          <h2 className="text-lg font-bold text-[#e5e2e1]">No films found</h2>
          <p className="text-[#af8782] text-sm max-w-xs">
            We couldn't find any movies matching "{debouncedQuery}". Try a different title.
          </p>
          <button
            onClick={() => setQuery('')}
            className="mt-2 px-5 py-2 rounded-full bg-[#e50914] text-white text-sm font-semibold active:scale-95 transition-all"
          >
            Clear Search
          </button>
        </div>
      )}

      {/* Grid — exactly 12 */}
      {!loading && !error && movies.length > 0 && (
        <>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-5 fade-in">
            {movies.map(movie => (
              <MovieCard key={movie.id} movie={movie} onClick={setSelected} />
            ))}
          </div>

          <Pagination
            page={page}
            totalPages={totalPages}
            onPrev={() => setPage(p => Math.max(1, p - 1))}
            onNext={() => setPage(p => Math.min(totalPages, p + 1))}
            onPage={setPage}
          />
        </>
      )}

      {/* Modal */}
      {selected && <MovieModal movie={selected} onClose={() => setSelected(null)} />}
    </main>
  );
}
