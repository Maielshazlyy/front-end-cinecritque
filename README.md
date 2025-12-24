# CineCritique Frontend

A beautiful, modern React frontend application for the CineCritique movie review platform.

## 🎬 Features

- **Movie Discovery**: Browse popular, top-rated, and upcoming movies from TMDB
- **Reviews**: Read and write movie reviews
- **Playlists**: Create and manage custom movie playlists
- **AI Chatbot**: Get movie recommendations using AI
- **Authentication**: Secure login and registration
- **Responsive Design**: Beautiful UI that works on all devices

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ and npm/yarn
- TMDB API key ([Get one here](https://www.themoviedb.org/settings/api))
- Backend API running (see [Backend README](../Cinecritique/README.md))

### Installation

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Create `.env` file** in the root directory:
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
   - Navigate to: `http://localhost:5173`

## 📁 Project Structure

```
CineCritique-Frontend/
├── src/
│   ├── components/      # Reusable components
│   │   ├── MovieCard.tsx
│   │   └── Navbar.tsx
│   ├── pages/          # Page components
│   │   ├── Home.tsx
│   │   ├── Login.tsx
│   │   ├── Register.tsx
│   │   ├── Movies.tsx
│   │   ├── MovieDetails.tsx
│   │   ├── Reviews.tsx
│   │   ├── Playlists.tsx
│   │   ├── Chatbot.tsx
│   │   └── Profile.tsx
│   ├── services/       # API services
│   │   ├── api.ts      # Backend API client
│   │   └── tmdb.ts     # TMDB API client
│   ├── context/        # React context
│   │   └── AuthContext.tsx
│   ├── types/          # TypeScript types
│   │   └── index.ts
│   ├── App.tsx         # Main app component
│   ├── main.tsx        # Entry point
│   └── index.css       # Global styles
├── public/             # Static assets
├── index.html          # HTML template
└── package.json        # Dependencies
```

## 🛠️ Tech Stack

- **React 18** with TypeScript
- **Vite** for fast development and building
- **Tailwind CSS** for styling
- **React Router** for navigation
- **Axios** for API calls
- **React Hot Toast** for notifications
- **Lucide React** for icons

## 📡 API Integration

The frontend integrates with two APIs:

1. **CineCritique Backend API** (`VITE_API_URL`)
   - Authentication (login/register)
   - Reviews management
   - Playlists management
   - User profile

2. **TMDB API** (`VITE_TMDB_API_KEY`)
   - Movie data (popular, top-rated, upcoming, now playing)
   - Movie search
   - Movie details
   - Movie posters and images

## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🌐 Environment Variables

| Variable | Description | Required | Default |
|----------|-------------|-----------|---------|
| `VITE_API_URL` | Backend API URL | Yes | `https://localhost:5001` |
| `VITE_TMDB_API_KEY` | TMDB API key | Yes | - |

## 🏗️ Building for Production

```bash
npm run build
```

The build output will be in the `dist` directory. You can deploy this to:
- Netlify
- Vercel
- GitHub Pages
- Any static hosting service

## 🎨 Features in Detail

### Authentication
- Secure login and registration
- JWT token management
- Protected routes
- User profile management
- Auto-logout on token expiration

### Movies
- Browse movies by category:
  - Popular
  - Top Rated
  - Now Playing
  - Upcoming
- Search movies
- View detailed movie information
- Movie posters and backdrops from TMDB
- Responsive movie cards

### Reviews
- View all movie reviews
- Write reviews (authenticated users only)
- Reviews linked to specific movies
- Review timestamps

### Playlists
- Create custom playlists
- Add movies to playlists
- View and manage playlists
- Delete playlists

### Chatbot
- AI-powered movie recommendations
- Interactive chat interface
- Real-time responses
- Movie suggestions based on preferences

## 🎨 Styling

The app uses Tailwind CSS with a custom dark theme:
- **Primary Color**: Blue shades (primary-500, primary-600, etc.)
- **Background**: Dark slate (slate-900, slate-800)
- **Cards**: Slate-800 with hover effects
- **Text**: White and slate variants
- **Accents**: Primary blue for interactive elements

## 🔒 Security

- JWT tokens stored in localStorage
- Protected routes for authenticated content
- API calls include authentication headers
- Input validation on forms

## 🐛 Troubleshooting

### CORS Errors
- Ensure backend CORS is configured for `http://localhost:5173`
- Check `appsettings.Development.json` in backend
- Verify backend is running

### API Connection Issues
- Verify backend is running on the correct port
- Check `VITE_API_URL` in `.env` file
- Check browser console for detailed errors
- Ensure backend API is accessible

### TMDB API Issues
- Verify `VITE_TMDB_API_KEY` is set correctly
- Check TMDB API status: https://status.themoviedb.org/
- Ensure API key has proper permissions
- Check browser console for API errors

### Build Issues
- Clear `node_modules` and reinstall: `rm -rf node_modules && npm install`
- Clear Vite cache: `rm -rf node_modules/.vite`
- Check Node.js version (requires 18+)

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 🤝 Integration with Backend

This frontend is designed to work with the CineCritique backend API. Make sure:

1. Backend is running (see [Backend README](../Cinecritique/README.md))
2. CORS is configured in backend for frontend URL
3. `VITE_API_URL` points to your backend
4. Backend API endpoints match the frontend expectations

## 📝 Development Notes

- All API calls use the standardized `ApiResponse<T>` format
- Error handling is consistent across all pages
- Loading states are implemented for better UX
- Toast notifications for user feedback
- Responsive design for mobile and desktop

## 📄 License

Same as the main CineCritique project.

## 🙏 Acknowledgments

- [The Movie Database (TMDB)](https://www.themoviedb.org/) for movie data
- React team for the amazing framework
- Vite team for the fast build tool
