import axios from 'axios';
import type { TMDBResponse, TMDBMovie } from '../types';

const TMDB_BASE_URL = 'https://api.themoviedb.org/3';
const TMDB_IMAGE_BASE = 'https://image.tmdb.org/t/p/w500';
const TMDB_BACKDROP_BASE = 'https://image.tmdb.org/t/p/w1280';

// Get your API key from https://www.themoviedb.org/settings/api
const TMDB_API_KEY = import.meta.env.VITE_TMDB_API_KEY || '21943ddb58ae76e229ca48bcbcd57685';

class TMDBService {
  private getImageUrl(path: string | null, size: 'w500' | 'w1280' = 'w500'): string {
    if (!path) return '/placeholder-movie.jpg';
    const base = size === 'w1280' ? TMDB_BACKDROP_BASE : TMDB_IMAGE_BASE;
    return `${base}${path}`;
  }

  async getPopularMovies(page: number = 1): Promise<TMDBMovie[]> {
    try {
      const response = await axios.get<TMDBResponse>(
        `${TMDB_BASE_URL}/movie/popular`,
        {
          params: {
            api_key: TMDB_API_KEY,
            page,
          },
        }
      );
      return response.data.results;
    } catch (error) {
      console.error('Error fetching popular movies:', error);
      return [];
    }
  }

  async getTopRatedMovies(page: number = 1): Promise<TMDBMovie[]> {
    try {
      const response = await axios.get<TMDBResponse>(
        `${TMDB_BASE_URL}/movie/top_rated`,
        {
          params: {
            api_key: TMDB_API_KEY,
            page,
          },
        }
      );
      return response.data.results;
    } catch (error) {
      console.error('Error fetching top rated movies:', error);
      return [];
    }
  }

  async getNowPlayingMovies(page: number = 1): Promise<TMDBMovie[]> {
    try {
      const response = await axios.get<TMDBResponse>(
        `${TMDB_BASE_URL}/movie/now_playing`,
        {
          params: {
            api_key: TMDB_API_KEY,
            page,
          },
        }
      );
      return response.data.results;
    } catch (error) {
      console.error('Error fetching now playing movies:', error);
      return [];
    }
  }

  async getUpcomingMovies(page: number = 1): Promise<TMDBMovie[]> {
    try {
      const response = await axios.get<TMDBResponse>(
        `${TMDB_BASE_URL}/movie/upcoming`,
        {
          params: {
            api_key: TMDB_API_KEY,
            page,
          },
        }
      );
      return response.data.results;
    } catch (error) {
      console.error('Error fetching upcoming movies:', error);
      return [];
    }
  }

  async searchMovies(query: string, page: number = 1): Promise<TMDBMovie[]> {
    try {
      const response = await axios.get<TMDBResponse>(
        `${TMDB_BASE_URL}/search/movie`,
        {
          params: {
            api_key: TMDB_API_KEY,
            query,
            page,
          },
        }
      );
      return response.data.results;
    } catch (error) {
      console.error('Error searching movies:', error);
      return [];
    }
  }

  async getMovieDetails(id: number): Promise<TMDBMovie | null> {
    try {
      const response = await axios.get<TMDBMovie>(
        `${TMDB_BASE_URL}/movie/${id}`,
        {
          params: {
            api_key: TMDB_API_KEY,
          },
        }
      );
      return response.data;
    } catch (error) {
      console.error('Error fetching movie details:', error);
      return null;
    }
  }

  getPosterUrl(path: string | null): string {
    return this.getImageUrl(path, 'w500');
  }

  getBackdropUrl(path: string | null): string {
    return this.getImageUrl(path, 'w1280');
  }

  // Convert TMDB movie to our Movie format
  convertToMovie(tmdbMovie: TMDBMovie): any {
    return {
      id: tmdbMovie.id,
      title: tmdbMovie.title,
      description: tmdbMovie.overview,
      posterUrl: this.getPosterUrl(tmdbMovie.poster_path),
      backdropUrl: this.getBackdropUrl(tmdbMovie.backdrop_path),
      rating: tmdbMovie.vote_average,
      year: new Date(tmdbMovie.release_date).getFullYear(),
      releaseDate: tmdbMovie.release_date,
      genreIds: tmdbMovie.genre_ids,
    };
  }
}

export const tmdb = new TMDBService();

