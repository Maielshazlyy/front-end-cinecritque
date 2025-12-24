# Frontend Setup Guide

## Quick Start

1. **Install dependencies**
   ```bash
   cd frontend
   npm install
   ```

2. **Create `.env` file** in the `frontend` directory:
   ```env
   VITE_API_URL=https://localhost:5001
   VITE_TMDB_API_KEY=your_tmdb_api_key_here
   ```

3. **Get TMDB API Key**
   - Visit: https://www.themoviedb.org/settings/api
   - Sign up or login
   - Create an API key
   - Copy it to your `.env` file

4. **Start the development server**
   ```bash
   npm run dev
   ```

5. **Open browser**
   - Navigate to: http://localhost:5173

## Environment Variables

Create a `.env` file in the `frontend` directory with:

```env
# Backend API URL
VITE_API_URL=https://localhost:5001

# TMDB API Key (get from https://www.themoviedb.org/settings/api)
VITE_TMDB_API_KEY=your_api_key_here
```

## Troubleshooting

- **CORS Errors**: Make sure backend is running and CORS is configured
- **API Connection**: Check that `VITE_API_URL` matches your backend URL
- **TMDB Errors**: Verify your API key is correct and active

