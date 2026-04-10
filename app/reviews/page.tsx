import type { Metadata } from 'next';
import { getReviews } from '@/lib/cosmic';
import ReviewCard from '@/components/ReviewCard';

export const metadata: Metadata = {
  title: 'Customer Reviews | Firekidplayz',
  description: 'See what our customers are saying about Firekidplayz products.',
};

export const revalidate = 60;

export default async function ReviewsPage() {
  const reviews = await getReviews();

  const averageRating = reviews.length > 0
    ? reviews.reduce((sum, r) => sum + (r.metadata?.rating ?? 0), 0) / reviews.length
    : 0;

  const ratingDistribution = [5, 4, 3, 2, 1].map((star) => ({
    star,
    count: reviews.filter((r) => r.metadata?.rating === star).length,
  }));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Page Header */}
      <div className="mb-12">
        <h1 className="text-4xl sm:text-5xl font-bold mb-4">
          Customer <span className="fire-text">Reviews</span>
        </h1>
        <p className="text-gray-400 text-lg">
          Hear from our {reviews.length} happy customers
        </p>
      </div>

      {/* Rating Summary */}
      {reviews.length > 0 && (
        <div className="bg-brand-card border border-brand-border rounded-2xl p-8 mb-12">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-8">
            {/* Average Rating */}
            <div className="text-center sm:text-left">
              <div className="text-5xl font-bold fire-text mb-1">{averageRating.toFixed(1)}</div>
              <div className="flex items-center gap-1 mb-1 justify-center sm:justify-start">
                {[1, 2, 3, 4, 5].map((star) => (
                  <svg
                    key={star}
                    className={`w-5 h-5 ${star <= Math.round(averageRating) ? 'text-yellow-400' : 'text-gray-600'}`}
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="text-gray-400 text-sm">{reviews.length} total reviews</p>
            </div>

            {/* Distribution */}
            <div className="flex-1 w-full sm:w-auto space-y-2">
              {ratingDistribution.map(({ star, count }) => (
                <div key={star} className="flex items-center gap-3">
                  <span className="text-sm text-gray-400 w-12">{star} star</span>
                  <div className="flex-1 h-2.5 bg-brand-border rounded-full overflow-hidden">
                    <div
                      className="h-full bg-yellow-400 rounded-full transition-all duration-500"
                      style={{
                        width: reviews.length > 0 ? `${(count / reviews.length) * 100}%` : '0%',
                      }}
                    />
                  </div>
                  <span className="text-sm text-gray-500 w-8 text-right">{count}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Reviews Grid */}
      {reviews.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((review) => (
            <ReviewCard key={review.id} review={review} showProduct={true} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20">
          <div className="text-6xl mb-4">⭐</div>
          <h3 className="text-xl font-semibold text-gray-300 mb-2">No reviews yet</h3>
          <p className="text-gray-500">Customer reviews will appear here.</p>
        </div>
      )}
    </div>
  );
}