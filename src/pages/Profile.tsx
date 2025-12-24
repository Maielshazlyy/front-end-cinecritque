import { useAuth } from '../context/AuthContext';
import { User, Mail, Shield, LogOut } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Profile() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  if (!user) {
    return null;
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="flex items-center space-x-2 mb-6">
        <User className="h-8 w-8 text-primary-500" />
        <h1 className="text-4xl font-bold text-white">Profile</h1>
      </div>

      <div className="bg-slate-800 rounded-lg p-8">
        <div className="flex items-center space-x-6 mb-8">
          <div className="w-24 h-24 bg-primary-600 rounded-full flex items-center justify-center">
            <User className="h-12 w-12 text-white" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-white">{user.username}</h2>
            <p className="text-slate-400">{user.email}</p>
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex items-center space-x-3 p-4 bg-slate-700 rounded-lg">
            <User className="h-5 w-5 text-primary-500" />
            <div>
              <p className="text-slate-400 text-sm">Username</p>
              <p className="text-white font-semibold">{user.username}</p>
            </div>
          </div>

          <div className="flex items-center space-x-3 p-4 bg-slate-700 rounded-lg">
            <Mail className="h-5 w-5 text-primary-500" />
            <div>
              <p className="text-slate-400 text-sm">Email</p>
              <p className="text-white font-semibold">{user.email}</p>
            </div>
          </div>

          <div className="flex items-center space-x-3 p-4 bg-slate-700 rounded-lg">
            <Shield className="h-5 w-5 text-primary-500" />
            <div>
              <p className="text-slate-400 text-sm">Role</p>
              <p className="text-white font-semibold capitalize">{user.role}</p>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-700">
            <button
              onClick={handleLogout}
              className="w-full bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-lg transition flex items-center justify-center space-x-2"
            >
              <LogOut className="h-5 w-5" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

