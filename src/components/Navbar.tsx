import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Film, Home, MessageSquare, List, LogOut, User, LogIn, UserPlus } from 'lucide-react';

export default function Navbar() {
  const { isAuthenticated, logout, user } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="bg-slate-800 border-b border-slate-700 sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center space-x-2 text-white hover:text-primary-400 transition">
            <Film className="h-6 w-6" />
            <span className="text-xl font-bold">CineCritique</span>
          </Link>

          <div className="hidden md:flex items-center space-x-6">
            <Link
              to="/"
              className="text-slate-300 hover:text-white transition flex items-center space-x-1"
            >
              <Home className="h-4 w-4" />
              <span>Home</span>
            </Link>
            <Link
              to="/movies"
              className="text-slate-300 hover:text-white transition flex items-center space-x-1"
            >
              <Film className="h-4 w-4" />
              <span>Movies</span>
            </Link>
            <Link
              to="/reviews"
              className="text-slate-300 hover:text-white transition flex items-center space-x-1"
            >
              <MessageSquare className="h-4 w-4" />
              <span>Reviews</span>
            </Link>

            {isAuthenticated ? (
              <>
                <Link
                  to="/playlists"
                  className="text-slate-300 hover:text-white transition flex items-center space-x-1"
                >
                  <List className="h-4 w-4" />
                  <span>Playlists</span>
                </Link>
                <Link
                  to="/chatbot"
                  className="text-slate-300 hover:text-white transition flex items-center space-x-1"
                >
                  <MessageSquare className="h-4 w-4" />
                  <span>Chatbot</span>
                </Link>
                <Link
                  to="/profile"
                  className="text-slate-300 hover:text-white transition flex items-center space-x-1"
                >
                  <User className="h-4 w-4" />
                  <span>{user?.username}</span>
                </Link>
                <button
                  onClick={handleLogout}
                  className="text-slate-300 hover:text-red-400 transition flex items-center space-x-1"
                >
                  <LogOut className="h-4 w-4" />
                  <span>Logout</span>
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="text-slate-300 hover:text-white transition flex items-center space-x-1"
                >
                  <LogIn className="h-4 w-4" />
                  <span>Login</span>
                </Link>
                <Link
                  to="/register"
                  className="bg-primary-600 hover:bg-primary-700 text-white px-4 py-2 rounded-lg transition flex items-center space-x-1"
                >
                  <UserPlus className="h-4 w-4" />
                  <span>Sign Up</span>
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}

