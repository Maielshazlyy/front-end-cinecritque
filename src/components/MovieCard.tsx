import { Link } from 'react-router-dom';
import { Star, Calendar } from 'lucide-react';
import type { TMDBMovie } from '../types';
import { tmdb } from '../services/tmdb';

interface MovieCardProps {
  movie: TMDBMovie;
}

export default function MovieCard({ movie }: MovieCardProps) {
  const posterUrl = tmdb.getPosterUrl(movie.poster_path);

  return (
    <Link
      to={`/movies/${movie.id}`}
      className="group bg-slate-800 rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
    >
      <div className="relative">
        <img
          src={posterUrl}
          alt={movie.title}
          className="w-full h-96 object-cover group-hover:opacity-80 transition-opacity"
          onError={(e) => {
            (e.target as HTMLImageElement).src = '/placeholder-movie.jpg';
          }}
        />
        <div className="absolute top-2 right-2 bg-black/70 backdrop-blur-sm px-2 py-1 rounded flex items-center space-x-1">
          <Star className="h-4 w-4 text-yellow-400 fill-yellow-400" />
          <span className="text-white text-sm font-semibold">
            {movie.vote_average.toFixed(1)}
          </span>
        </div>
      </div>
      <div className="p-4">
        <h3 className="text-white font-semibold text-lg mb-2 line-clamp-2 group-hover:text-primary-400 transition">
          {movie.title}
        </h3>
        <div className="flex items-center justify-between text-slate-400 text-sm">
          <div className="flex items-center space-x-1">
            <Calendar className="h-4 w-4" />
            <span>{new Date(movie.release_date).getFullYear()}</span>
          </div>
          <span className="text-slate-500">{movie.vote_count} votes</span>
        </div>
        {movie.overview && (
          <p className="text-slate-400 text-sm mt-2 line-clamp-2">{movie.overview}</p>
        )}
      </div>
    </Link>
  );
}

