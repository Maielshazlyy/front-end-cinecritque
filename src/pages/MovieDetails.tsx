import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { tmdb } from '../services/tmdb';
import { api } from '../services/api';
import { useAuth } from '../context/AuthContext';
import type { TMDBMovie, Review } from '../types';
import { Star, Calendar, MessageSquare, Plus } from 'lucide-react';
import toast from 'react-hot-toast';

export default function MovieDetails() {
  const { id } = useParams<{ id: string }>();
  const { isAuthenticated, user } = useAuth();
  const [movie, setMovie] = useState<TMDBMovie | null>(null);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [reviewContent, setReviewContent] = useState('');
  const [showReviewForm, setShowReviewForm] = useState(false);

  useEffect(() => {
    if (id) {
      fetchMovieDetails();
      fetchReviews();
    }
  }, [id]);

  const fetchMovieDetails = async () => {
    if (!id) return;
    setLoading(true);
    const movieData = await tmdb.getMovieDetails(parseInt(id));
    setMovie(movieData);
    setLoading(false);
  };

  const fetchReviews = async () => {
    if (!id) return;
    try {
      const response = await api.getReviewsByMovie(parseInt(id));
      if (response.success && response.data) {
        setReviews(response.data);
      }
    } catch (error) {
      console.error('Error fetching reviews:', error);
    }
  };

  const handleSubmitReview = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isAuthenticated || !user || !id) {
      toast.error('Please login to submit a review');
      return;
    }

    try {
      const response = await api.createReview({
        movieId: parseInt(id),
        userId: parseInt(user.userId),
        content: reviewContent,
        dateCreated: new Date().toISOString(),
      });

      if (response.success) {
        toast.success('Review submitted successfully!');
        setReviewContent('');
        setShowReviewForm(false);
        fetchReviews();
      } else {
        toast.error(response.message || 'Failed to submit review');
      }
    } catch (error: any) {
      toast.error(error.message || 'Failed to submit review');
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-500"></div>
      </div>
    );
  }

  if (!movie) {
    return (
      <div className="text-center py-12">
        <p className="text-slate-400 text-lg">Movie not found</p>
        <Link to="/movies" className="text-primary-500 hover:text-primary-400 mt-4 inline-block">
          Back to Movies
        </Link>
      </div>
    );
  }

  const backdropUrl = tmdb.getBackdropUrl(movie.backdrop_path);
  const posterUrl = tmdb.getPosterUrl(movie.poster_path);

  return (
    <div className="space-y-6">
      {/* Hero Section */}
      <div
        className="relative h-96 rounded-lg overflow-hidden mb-8"
        style={{
          backgroundImage: `url(${backdropUrl})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/80 to-transparent" />
        <div className="relative h-full flex items-end p-8">
          <div className="flex space-x-6">
            <img
              src={posterUrl}
              alt={movie.title}
              className="w-48 h-72 object-cover rounded-lg shadow-2xl"
            />
            <div className="flex-1">
              <h1 className="text-4xl font-bold text-white mb-4">{movie.title}</h1>
              <div className="flex items-center space-x-4 mb-4">
                <div className="flex items-center space-x-1 bg-black/70 px-3 py-1 rounded">
                  <Star className="h-5 w-5 text-yellow-400 fill-yellow-400" />
                  <span className="text-white font-semibold">
                    {movie.vote_average.toFixed(1)}
                  </span>
                </div>
                <div className="flex items-center space-x-1 text-slate-300">
                  <Calendar className="h-5 w-5" />
                  <span>{new Date(movie.release_date).getFullYear()}</span>
                </div>
                <span className="text-slate-400">{movie.vote_count} votes</span>
              </div>
              <p className="text-slate-300 text-lg max-w-3xl">{movie.overview}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Actions */}
      {isAuthenticated && (
        <div className="flex space-x-4">
          <button
            onClick={() => setShowReviewForm(!showReviewForm)}
            className="bg-primary-600 hover:bg-primary-700 text-white px-6 py-2 rounded-lg transition flex items-center space-x-2"
          >
            <MessageSquare className="h-5 w-5" />
            <span>Write Review</span>
          </button>
          <button className="bg-slate-700 hover:bg-slate-600 text-white px-6 py-2 rounded-lg transition flex items-center space-x-2">
            <Plus className="h-5 w-5" />
            <span>Add to Playlist</span>
          </button>
        </div>
      )}

      {/* Review Form */}
      {showReviewForm && isAuthenticated && (
        <div className="bg-slate-800 rounded-lg p-6">
          <h3 className="text-xl font-bold text-white mb-4">Write a Review</h3>
          <form onSubmit={handleSubmitReview} className="space-y-4">
            <textarea
              value={reviewContent}
              onChange={(e) => setReviewContent(e.target.value)}
              required
              minLength={10}
              rows={4}
              className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
              placeholder="Share your thoughts about this movie..."
            />
            <div className="flex space-x-2">
              <button
                type="submit"
                className="bg-primary-600 hover:bg-primary-700 text-white px-6 py-2 rounded-lg transition"
              >
                Submit Review
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowReviewForm(false);
                  setReviewContent('');
                }}
                className="bg-slate-700 hover:bg-slate-600 text-white px-6 py-2 rounded-lg transition"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Reviews Section */}
      <div>
        <div className="flex items-center space-x-2 mb-6">
          <MessageSquare className="h-6 w-6 text-primary-500" />
          <h2 className="text-2xl font-bold text-white">Reviews ({reviews.length})</h2>
        </div>
        {reviews.length === 0 ? (
          <div className="bg-slate-800 rounded-lg p-8 text-center">
            <p className="text-slate-400">No reviews yet. Be the first to review this movie!</p>
          </div>
        ) : (
          <div className="space-y-4">
            {reviews.map((review) => (
              <div key={review.id} className="bg-slate-800 rounded-lg p-6">
                <p className="text-white mb-2">{review.content}</p>
                <p className="text-slate-400 text-sm">
                  {new Date(review.dateCreated).toLocaleDateString()}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

