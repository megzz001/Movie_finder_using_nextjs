const BASE = 'https://api.themoviedb.org/3';
const API_KEY = process.env.NEXT_PUBLIC_TMDB_API_KEY || '';

export const IMG_BASE = 'https://image.tmdb.org/t/p';

export interface Movie {
  id: number;
  title: string;
  poster_path: string | null;
  backdrop_path: string | null;
  release_date: string;
  vote_average: number;
  overview: string;
  genre_ids: number[];
  genres?: { id: number; name: string }[];
  runtime?: number;
  tagline?: string;
  status?: string;
}

export interface MovieResponse {
  page: number;
  results: Movie[];
  total_pages: number;
  total_results: number;
}

async function tmdbFetch(path: string, params: Record<string, string> = {}) {
  const url = new URL(`${BASE}${path}`);
  url.searchParams.set('api_key', API_KEY);
  for (const [k, v] of Object.entries(params)) {
    url.searchParams.set(k, v);
  }
  const res = await fetch(url.toString(), { next: { revalidate: 300 } });
  if (!res.ok) throw new Error(`TMDB error: ${res.status}`);
  return res.json();
}

export async function getPopularMovies(page = 1): Promise<MovieResponse> {
  return tmdbFetch('/movie/popular', { page: String(page) });
}

export async function searchMovies(query: string, page = 1): Promise<MovieResponse> {
  return tmdbFetch('/search/movie', { query, page: String(page), include_adult: 'false' });
}

export async function getMovieDetails(id: number): Promise<Movie> {
  return tmdbFetch(`/movie/${id}`);
}

export function posterUrl(path: string | null, size: 'w342' | 'w500' | 'original' = 'w342') {
  if (!path) return null;
  return `${IMG_BASE}/${size}${path}`;
}

export function backdropUrl(path: string | null) {
  if (!path) return null;
  return `${IMG_BASE}/w1280${path}`;
}
