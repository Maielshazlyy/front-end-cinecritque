import axios, { AxiosInstance } from 'axios';
import type { ApiResponse } from '../types';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

class ApiClient {
  private client: AxiosInstance;

  constructor() {
    this.client = axios.create({
      baseURL: API_BASE_URL,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    // Add token to requests
    this.client.interceptors.request.use((config) => {
      const token = localStorage.getItem('token');
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
      return config;
    });

    // Handle responses
    this.client.interceptors.response.use(
      (response) => response.data,
      (error) => {
        const errorResponse = error.response?.data || {
          success: false,
          message: error.message || 'An error occurred',
        };
        return Promise.reject(errorResponse);
      }
    );
  }
// Auth
async login(username: string, password: string): Promise<ApiResponse<any>> {
  return this.client.post('/api/login/login', { username, password });
}

async register(userData: {
  username: string;
  email: string;
  password: string;
  role?: string;
}): Promise<ApiResponse<any>> {
  return this.client.post('/api/login/register', userData);
}

   // Movies
  async getMovies(): Promise<ApiResponse<any[]>> {
    return this.client.get('/api/movies');
  }

  async getMovie(id: number): Promise<ApiResponse<any>> {
    return this.client.get(`/api/movies/${id}`);
  }

  async searchMovies(title: string): Promise<ApiResponse<any[]>> {
    return this.client.get(`/api/movies/search?title=${encodeURIComponent(title)}`);
  }

  async getMoviesByGenre(genre: string): Promise<ApiResponse<any[]>> {
    return this.client.get(`/api/movies/genre/${encodeURIComponent(genre)}`);
  }

  async getTopRatedMovies(): Promise<ApiResponse<any[]>> {
    return this.client.get('/api/movies/top-rated');
  }

  // Reviews
  async getReviews(): Promise<ApiResponse<any[]>> {
    return this.client.get('/api/reviews');
  }

  async getReview(id: number): Promise<ApiResponse<any>> {
    return this.client.get(`/api/reviews/${id}`);
  }

  async getReviewsByMovie(movieId: number): Promise<ApiResponse<any[]>> {
    return this.client.get(`/api/reviews/movie/${movieId}`);
  }

  async createReview(review: any): Promise<ApiResponse<any>> {
    return this.client.post('/api/reviews', review);
  }

  async updateReview(id: number, review: any): Promise<ApiResponse<any>> {
    return this.client.put(`/api/reviews/${id}`, review);
  }

  async deleteReview(id: number): Promise<ApiResponse<any>> {
    return this.client.delete(`/api/reviews/${id}`);
  }

  // Playlists
  async getPlaylists(): Promise<ApiResponse<any[]>> {
    return this.client.get('/api/Playlist');
  }

  async getPlaylist(id: number): Promise<ApiResponse<any>> {
    return this.client.get(`/api/Playlist/${id}`);
  }

  async getUserPlaylists(userId: number): Promise<ApiResponse<any[]>> {
    return this.client.get(`/api/Playlist/user/${userId}`);
  }

  async createPlaylist(playlist: any): Promise<ApiResponse<any>> {
    return this.client.post('/api/Playlist', playlist);
  }

  async addMovieToPlaylist(playlistId: number, movieId: number): Promise<ApiResponse<any>> {
    return this.client.post('/api/Playlist/add-movie', { playlistId, movieId });
  }

  async deletePlaylist(id: number): Promise<ApiResponse<any>> {
    return this.client.delete(`/api/Playlist/${id}`);
  }

  // Chatbot
  async sendChatMessage(message: string): Promise<ApiResponse<string>> {
    return this.client.post('/api/Chatbot/chat', { message });
  }
}

export const api = new ApiClient();

