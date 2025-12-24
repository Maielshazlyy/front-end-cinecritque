# Project Structure

This frontend is a **separate project** that integrates with the CineCritique backend API.

## 📂 Directory Structure

```
CineCritique-Frontend/
├── public/                 # Static assets
│   └── vite.svg
├── src/
│   ├── components/         # Reusable React components
│   │   ├── MovieCard.tsx  # Movie card component
│   │   └── Navbar.tsx     # Navigation bar
│   ├── context/           # React Context providers
│   │   └── AuthContext.tsx # Authentication context
│   ├── pages/              # Page components
│   │   ├── Home.tsx        # Home page
│   │   ├── Login.tsx       # Login page
│   │   ├── Register.tsx    # Registration page
│   │   ├── Movies.tsx      # Movies listing
│   │   ├── MovieDetails.tsx # Movie details page
│   │   ├── Reviews.tsx     # Reviews page
│   │   ├── Playlists.tsx   # Playlists page
│   │   ├── Chatbot.tsx     # Chatbot page
│   │   └── Profile.tsx     # User profile page
│   ├── services/           # API services
│   │   ├── api.ts          # Backend API client
│   │   └── tmdb.ts         # TMDB API client
│   ├── types/              # TypeScript type definitions
│   │   └── index.ts        # All type definitions
│   ├── App.tsx             # Main app component with routing
│   ├── main.tsx            # Application entry point
│   └── index.css           # Global styles (Tailwind)
├── .env                    # Environment variables (create this)
├── .env.example            # Example environment file
├── .gitignore             # Git ignore rules
├── index.html              # HTML template
├── package.json            # Dependencies and scripts
├── postcss.config.js       # PostCSS configuration
├── tailwind.config.js      # Tailwind CSS configuration
├── tsconfig.json           # TypeScript configuration
├── tsconfig.node.json      # TypeScript config for Node
├── vite.config.ts          # Vite configuration
├── README.md               # Main documentation
├── SETUP.md                # Setup instructions
└── INTEGRATION.md          # Backend integration guide
```

## 🔗 Integration Points

### Backend API Integration
- **Service**: `src/services/api.ts`
- **Base URL**: Configured via `VITE_API_URL` environment variable
- **Authentication**: JWT tokens stored in localStorage
- **All API calls**: Go through the centralized API client

### TMDB API Integration
- **Service**: `src/services/tmdb.ts`
- **API Key**: Configured via `VITE_TMDB_API_KEY` environment variable
- **Used for**: Movie data, images, search

## 📦 Key Files

### `src/services/api.ts`
Centralized API client that:
- Handles all backend API calls
- Automatically adds JWT tokens
- Provides consistent error handling
- Uses standardized response format

### `src/context/AuthContext.tsx`
Authentication context that:
- Manages user authentication state
- Handles login/logout
- Stores JWT tokens
- Provides auth state to all components

### `src/App.tsx`
Main application component with:
- React Router setup
- Route definitions
- Protected route logic
- Navigation structure

## 🎯 Component Hierarchy

```
App
├── AuthProvider (Context)
│   └── Router
│       ├── Navbar (always visible)
│       └── Routes
│           ├── Home (public)
│           ├── Login (public)
│           ├── Register (public)
│           ├── Movies (public)
│           ├── MovieDetails (public)
│           ├── Reviews (public)
│           ├── Playlists (protected)
│           ├── Chatbot (protected)
│           └── Profile (protected)
```

## 🔐 Authentication Flow

1. User visits login page
2. Submits credentials
3. `AuthContext.login()` calls backend API
4. Backend returns JWT token
5. Token stored in localStorage
6. User redirected to protected pages
7. All API calls include token in headers

## 📡 API Communication

### Request Flow
```
Component → API Service → Axios → Backend API
```

### Response Flow
```
Backend API → Axios → API Service → Component
```

All responses follow the `ApiResponse<T>` format for consistency.

## 🎨 Styling

- **Framework**: Tailwind CSS
- **Theme**: Dark mode (slate colors)
- **Components**: Custom styled with Tailwind utilities
- **Icons**: Lucide React
- **Responsive**: Mobile-first design

## 🚀 Build Process

1. **Development**: `npm run dev`
   - Vite dev server
   - Hot module replacement
   - Fast refresh

2. **Production**: `npm run build`
   - TypeScript compilation
   - Vite bundling
   - Output to `dist/` folder

3. **Preview**: `npm run preview`
   - Preview production build locally

## 📝 Environment Configuration

Create `.env` file with:
```env
VITE_API_URL=https://localhost:5001
VITE_TMDB_API_KEY=your_key_here
```

These are used at build time by Vite.

