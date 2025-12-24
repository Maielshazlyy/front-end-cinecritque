import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../services/api';
import type { Review } from '../types';
import { MessageSquare, Film } from 'lucide-react';

export default function Reviews() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchReviews();
  }, []);

  const fetchReviews = async () => {
    try {
      const response = await api.getReviews();
      if (response.success && response.data) {
        setReviews(response.data);
      }
    } catch (error) {
      console.error('Error fetching reviews:', error);
    } finally {
      setLoading(false);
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
      <div className="flex items-center space-x-2 mb-6">
        <MessageSquare className="h-8 w-8 text-primary-500" />
        <h1 className="text-4xl font-bold text-white">Movie Reviews</h1>
      </div>

      {reviews.length === 0 ? (
        <div className="bg-slate-800 rounded-lg p-12 text-center">
          <MessageSquare className="h-16 w-16 text-slate-600 mx-auto mb-4" />
          <p className="text-slate-400 text-lg mb-4">No reviews yet</p>
          <Link
            to="/movies"
            className="text-primary-500 hover:text-primary-400 transition inline-flex items-center space-x-2"
          >
            <Film className="h-5 w-5" />
            <span>Browse Movies</span>
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {reviews.map((review) => (
            <div key={review.id} className="bg-slate-800 rounded-lg p-6 hover:bg-slate-750 transition">
              <div className="flex items-start justify-between mb-2">
                <Link
                  to={`/movies/${review.movieId}`}
                  className="text-primary-500 hover:text-primary-400 transition font-semibold"
                >
                  Movie #{review.movieId}
                </Link>
                <span className="text-slate-400 text-sm">
                  {new Date(review.dateCreated).toLocaleDateString()}
                </span>
              </div>
              <p className="text-white">{review.content}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

