# Backend Integration Guide

This document explains how the frontend integrates with the CineCritique backend API.

## 🔗 API Connection

The frontend connects to the backend API using the `VITE_API_URL` environment variable.

### Default Configuration
- **Development**: `https://localhost:5001`
- **Production**: Update in `.env` file

## 📡 API Endpoints Used

### Authentication
- `POST /api/Auth/login` - User login
- `POST /api/Auth/register` - User registration

### Movies
- `GET /api/movies` - Get all movies
- `GET /api/movies/{id}` - Get movie by ID
- `GET /api/movies/search?title={title}` - Search movies
- `GET /api/movies/genre/{genre}` - Get movies by genre
- `GET /api/movies/top-rated` - Get top rated movies

### Reviews
- `GET /api/reviews` - Get all reviews
- `GET /api/reviews/{id}` - Get review by ID
- `GET /api/reviews/movie/{movieId}` - Get reviews for a movie
- `POST /api/reviews` - Create a review
- `PUT /api/reviews/{id}` - Update a review
- `DELETE /api/reviews/{id}` - Delete a review

### Playlists
- `GET /api/Playlist` - Get all playlists
- `GET /api/Playlist/{id}` - Get playlist by ID
- `GET /api/Playlist/user/{userId}` - Get user's playlists
- `POST /api/Playlist` - Create playlist
- `POST /api/Playlist/add-movie` - Add movie to playlist
- `DELETE /api/Playlist/{id}` - Delete playlist

### Chatbot
- `POST /api/Chatbot/chat` - Send message to chatbot

## 🔐 Authentication Flow

1. User logs in via `/api/Auth/login`
2. Backend returns JWT token in response
3. Frontend stores token in localStorage
4. All subsequent API calls include token in `Authorization` header:
   ```
   Authorization: Bearer {token}
   ```

## 📦 Response Format

All API responses follow this format:

```typescript
{
  success: boolean;
  message: string;
  data: T | null;
  errors: string[];
  statusCode: number;
}
```

## 🛠️ API Client

The frontend uses a centralized API client (`src/services/api.ts`) that:
- Automatically adds JWT token to requests
- Handles response formatting
- Provides error handling
- Uses Axios for HTTP requests

## 🔧 Configuration

### CORS Setup

The backend must allow requests from the frontend origin. Update `appsettings.Development.json`:

```json
{
  "Cors": {
    "AllowedOrigins": [
      "http://localhost:5173"
    ]
  }
}
```

### Environment Variables

Create `.env` file in frontend root:

```env
VITE_API_URL=https://localhost:5001
VITE_TMDB_API_KEY=your_tmdb_api_key
```

## 🚨 Troubleshooting

### CORS Errors
- Ensure backend CORS includes frontend URL
- Check `appsettings.Development.json` in backend
- Verify backend is running

### Authentication Issues
- Check token is stored in localStorage
- Verify token is included in request headers
- Check token expiration

### API Connection
- Verify `VITE_API_URL` is correct
- Check backend is running
- Check network tab in browser DevTools

## 📝 Notes

- The frontend uses TMDB API directly for movie data
- Backend API is used for user data, reviews, and playlists
- All authenticated endpoints require valid JWT token
- Token is automatically included in API client requests

