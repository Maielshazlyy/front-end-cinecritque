import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { api } from '../services/api';
import type { Playlist } from '../types';
import { Plus, List, Trash2, Film } from 'lucide-react';
import toast from 'react-hot-toast';

export default function Playlists() {
  const { user } = useAuth();
  const [playlists, setPlaylists] = useState<Playlist[]>([]);
  const [loading, setLoading] = useState(true);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [playlistName, setPlaylistName] = useState('');

  useEffect(() => {
    if (user) {
      fetchPlaylists();
    }
  }, [user]);

  const fetchPlaylists = async () => {
    if (!user) return;
    try {
      const userId = parseInt(user.userId);
      const response = await api.getUserPlaylists(userId);
      if (response.success && response.data) {
        setPlaylists(response.data);
      }
    } catch (error) {
      console.error('Error fetching playlists:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreatePlaylist = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !playlistName.trim()) return;

    try {
      const response = await api.createPlaylist({
        name: playlistName,
        userId: parseInt(user.userId),
      });

      if (response.success) {
        toast.success('Playlist created successfully!');
        setPlaylistName('');
        setShowCreateForm(false);
        fetchPlaylists();
      } else {
        toast.error(response.message || 'Failed to create playlist');
      }
    } catch (error: any) {
      toast.error(error.message || 'Failed to create playlist');
    }
  };

  const handleDeletePlaylist = async (id: number) => {
    if (!confirm('Are you sure you want to delete this playlist?')) return;

    try {
      const response = await api.deletePlaylist(id);
      if (response.success) {
        toast.success('Playlist deleted successfully!');
        fetchPlaylists();
      } else {
        toast.error(response.message || 'Failed to delete playlist');
      }
    } catch (error: any) {
      toast.error(error.message || 'Failed to delete playlist');
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-500"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-2">
          <List className="h-8 w-8 text-primary-500" />
          <h1 className="text-4xl font-bold text-white">My Playlists</h1>
        </div>
        <button
          onClick={() => setShowCreateForm(!showCreateForm)}
          className="bg-primary-600 hover:bg-primary-700 text-white px-6 py-2 rounded-lg transition flex items-center space-x-2"
        >
          <Plus className="h-5 w-5" />
          <span>Create Playlist</span>
        </button>
      </div>

      {/* Create Form */}
      {showCreateForm && (
        <div className="bg-slate-800 rounded-lg p-6">
          <h3 className="text-xl font-bold text-white mb-4">Create New Playlist</h3>
          <form onSubmit={handleCreatePlaylist} className="space-y-4">
            <input
              type="text"
              value={playlistName}
              onChange={(e) => setPlaylistName(e.target.value)}
              required
              minLength={3}
              className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
              placeholder="Playlist name"
            />
            <div className="flex space-x-2">
              <button
                type="submit"
                className="bg-primary-600 hover:bg-primary-700 text-white px-6 py-2 rounded-lg transition"
              >
                Create
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowCreateForm(false);
                  setPlaylistName('');
                }}
                className="bg-slate-700 hover:bg-slate-600 text-white px-6 py-2 rounded-lg transition"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Playlists Grid */}
      {playlists.length === 0 ? (
        <div className="bg-slate-800 rounded-lg p-12 text-center">
          <List className="h-16 w-16 text-slate-600 mx-auto mb-4" />
          <p className="text-slate-400 text-lg mb-4">No playlists yet</p>
          <button
            onClick={() => setShowCreateForm(true)}
            className="text-primary-500 hover:text-primary-400 transition"
          >
            Create your first playlist
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {playlists.map((playlist) => (
            <div key={playlist.id} className="bg-slate-800 rounded-lg p-6 hover:bg-slate-750 transition">
              <div className="flex items-start justify-between mb-4">
                <h3 className="text-xl font-bold text-white">{playlist.name}</h3>
                <button
                  onClick={() => handleDeletePlaylist(playlist.id)}
                  className="text-red-400 hover:text-red-300 transition"
                >
                  <Trash2 className="h-5 w-5" />
                </button>
              </div>
              <div className="flex items-center space-x-2 text-slate-400 mb-4">
                <Film className="h-4 w-4" />
                <span>{playlist.movies?.length || 0} movies</span>
              </div>
              {playlist.movies && playlist.movies.length > 0 && (
                <div className="space-y-2">
                  {playlist.movies.slice(0, 3).map((movie) => (
                    <div key={movie.id} className="text-slate-300 text-sm">
                      • {movie.title}
                    </div>
                  ))}
                  {playlist.movies.length > 3 && (
                    <div className="text-slate-500 text-sm">
                      +{playlist.movies.length - 3} more
                    </div>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

