import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { tmdb } from '../services/tmdb';
import MovieCard from '../components/MovieCard';
import type { TMDBMovie } from '../types';
import { Film, TrendingUp, Star, Play } from 'lucide-react';

export default function Home() {
  const [popularMovies, setPopularMovies] = useState<TMDBMovie[]>([]);
  const [topRated, setTopRated] = useState<TMDBMovie[]>([]);
  const [nowPlaying, setNowPlaying] = useState<TMDBMovie[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMovies = async () => {
      setLoading(true);
      const [popular, top, playing] = await Promise.all([
        tmdb.getPopularMovies(1),
        tmdb.getTopRatedMovies(1),
        tmdb.getNowPlayingMovies(1),
      ]);
      setPopularMovies(popular.slice(0, 8));
      setTopRated(top.slice(0, 8));
      setNowPlaying(playing.slice(0, 8));
      setLoading(false);
    };

    fetchMovies();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-500"></div>
      </div>
    );
  }

  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <section className="text-center py-12">
        <div className="flex items-center justify-center mb-4">
          <Film className="h-16 w-16 text-primary-500" />
        </div>
        <h1 className="text-5xl font-bold text-white mb-4">
          Welcome to <span className="text-primary-500">CineCritique</span>
        </h1>
        <p className="text-xl text-slate-400 mb-8 max-w-2xl mx-auto">
          Discover, review, and share your favorite movies. Join our community of film enthusiasts!
        </p>
        <div className="flex items-center justify-center space-x-4">
          <Link
            to="/movies"
            className="bg-primary-600 hover:bg-primary-700 text-white px-8 py-3 rounded-lg font-semibold transition flex items-center space-x-2"
          >
            <Play className="h-5 w-5" />
            <span>Explore Movies</span>
          </Link>
          <Link
            to="/reviews"
            className="bg-slate-700 hover:bg-slate-600 text-white px-8 py-3 rounded-lg font-semibold transition"
          >
            View Reviews
          </Link>
        </div>
      </section>

      {/* Popular Movies */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-2">
            <TrendingUp className="h-6 w-6 text-primary-500" />
            <h2 className="text-3xl font-bold text-white">Popular Movies</h2>
          </div>
          <Link
            to="/movies?category=popular"
            className="text-primary-500 hover:text-primary-400 transition"
          >
            View All →
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {popularMovies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      </section>

      {/* Top Rated */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-2">
            <Star className="h-6 w-6 text-yellow-500" />
            <h2 className="text-3xl font-bold text-white">Top Rated</h2>
          </div>
          <Link
            to="/movies?category=top-rated"
            className="text-primary-500 hover:text-primary-400 transition"
          >
            View All →
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {topRated.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      </section>

      {/* Now Playing */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-2">
            <Play className="h-6 w-6 text-green-500" />
            <h2 className="text-3xl font-bold text-white">Now Playing</h2>
          </div>
          <Link
            to="/movies?category=now-playing"
            className="text-primary-500 hover:text-primary-400 transition"
          >
            View All →
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {nowPlaying.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      </section>
    </div>
  );
}

