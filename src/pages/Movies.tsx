import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { tmdb } from '../services/tmdb';
import MovieCard from '../components/MovieCard';
import type { TMDBMovie } from '../types';
import { Search, Film, TrendingUp, Star, Play, Calendar } from 'lucide-react';

export default function Movies() {
  const [searchParams] = useSearchParams();
  const category = searchParams.get('category') || 'popular';
  const [movies, setMovies] = useState<TMDBMovie[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [page, setPage] = useState(1);

  useEffect(() => {
    fetchMovies();
  }, [category, page]);

  const fetchMovies = async () => {
    setLoading(true);
    let results: TMDBMovie[] = [];

    switch (category) {
      case 'popular':
        results = await tmdb.getPopularMovies(page);
        break;
      case 'top-rated':
        results = await tmdb.getTopRatedMovies(page);
        break;
      case 'now-playing':
        results = await tmdb.getNowPlayingMovies(page);
        break;
      case 'upcoming':
        results = await tmdb.getUpcomingMovies(page);
        break;
      default:
        results = await tmdb.getPopularMovies(page);
    }

    setMovies(results);
    setLoading(false);
  };

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;

    setLoading(true);
    const results = await tmdb.searchMovies(searchQuery);
    setMovies(results);
    setLoading(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-2 mb-6">
        <Film className="h-8 w-8 text-primary-500" />
        <h1 className="text-4xl font-bold text-white">Movies</h1>
      </div>

      {/* Search */}
      <form onSubmit={handleSearch} className="flex space-x-2 mb-6">
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search movies..."
          className="flex-1 px-4 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
        />
        <button
          type="submit"
          className="bg-primary-600 hover:bg-primary-700 text-white px-6 py-2 rounded-lg transition flex items-center space-x-2"
        >
          <Search className="h-5 w-5" />
          <span>Search</span>
        </button>
      </form>

      {/* Category Tabs */}
      <div className="flex space-x-2 overflow-x-auto scrollbar-hide pb-2">
        <button
          onClick={() => {
            setPage(1);
            window.location.href = '/movies?category=popular';
          }}
          className={`px-4 py-2 rounded-lg transition whitespace-nowrap flex items-center space-x-2 ${
            category === 'popular'
              ? 'bg-primary-600 text-white'
              : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
          }`}
        >
          <TrendingUp className="h-4 w-4" />
          <span>Popular</span>
        </button>
        <button
          onClick={() => {
            setPage(1);
            window.location.href = '/movies?category=top-rated';
          }}
          className={`px-4 py-2 rounded-lg transition whitespace-nowrap flex items-center space-x-2 ${
            category === 'top-rated'
              ? 'bg-primary-600 text-white'
              : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
          }`}
        >
          <Star className="h-4 w-4" />
          <span>Top Rated</span>
        </button>
        <button
          onClick={() => {
            setPage(1);
            window.location.href = '/movies?category=now-playing';
          }}
          className={`px-4 py-2 rounded-lg transition whitespace-nowrap flex items-center space-x-2 ${
            category === 'now-playing'
              ? 'bg-primary-600 text-white'
              : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
          }`}
        >
          <Play className="h-4 w-4" />
          <span>Now Playing</span>
        </button>
        <button
          onClick={() => {
            setPage(1);
            window.location.href = '/movies?category=upcoming';
          }}
          className={`px-4 py-2 rounded-lg transition whitespace-nowrap flex items-center space-x-2 ${
            category === 'upcoming'
              ? 'bg-primary-600 text-white'
              : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
          }`}
        >
          <Calendar className="h-4 w-4" />
          <span>Upcoming</span>
        </button>
      </div>

      {/* Movies Grid */}
      {loading ? (
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-500"></div>
        </div>
      ) : movies.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-slate-400 text-lg">No movies found</p>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {movies.map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>
          <div className="flex justify-center space-x-2 mt-8">
            <button
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page === 1}
              className="px-4 py-2 bg-slate-800 text-white rounded-lg hover:bg-slate-700 disabled:opacity-50"
            >
              Previous
            </button>
            <span className="px-4 py-2 text-slate-300">Page {page}</span>
            <button
              onClick={() => setPage((p) => p + 1)}
              className="px-4 py-2 bg-slate-800 text-white rounded-lg hover:bg-slate-700"
            >
              Next
            </button>
          </div>
        </>
      )}
    </div>
  );
}

