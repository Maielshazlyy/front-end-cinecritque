// API Response Types
export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T | null;
  errors: string[];
  statusCode: number;
}

// Auth Types
export interface LoginDto {
  username: string;
  password: string;
}

export interface RegisterDto {
  username: string;
  email: string;
  password: string;
  role?: string;
}

export interface AuthResponseDto {
  token: string;
  userId: string;
  username: string;
  email: string;
  role: string;
  expiresAt: string;
}

// Movie Types
export interface Movie {
  id: number;
  title: string;
  genre: string;
  genreId: number;
  year: number;
  description: string;
  posterUrl: string;
  rating: number;
}

export interface TMDBMovie {
  id: number;
  title: string;
  overview: string;
  release_date: string;
  poster_path: string | null;
  backdrop_path: string | null;
  vote_average: number;
  vote_count: number;
  genre_ids: number[];
  popularity: number;
}

export interface TMDBResponse {
  page: number;
  results: TMDBMovie[];
  total_pages: number;
  total_results: number;
}

// Review Types
export interface Review {
  id: number;
  movieId: number;
  userId: number;
  content: string;
  dateCreated: string;
}

export interface ReviewDto {
  movieId: number;
  userId: number;
  content: string;
  dateCreated: string;
}

// Playlist Types
export interface Playlist {
  id: number;
  name: string;
  userId: number;
  movies: Movie[];
}

export interface CreatePlaylistDto {
  name: string;
  userId: number;
}

export interface AddMovieToPlaylistDto {
  playlistId: number;
  movieId: number;
}

// Chat Types
export interface ChatRequest {
  message: string;
}

// User Types
export interface User {
  id: string;
  username: string;
  email: string;
  role: string;
  isActive: boolean;
}

