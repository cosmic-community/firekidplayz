import Link from 'next/link';
import { getMetafieldValue } from '@/lib/cosmic';
import StarRating from '@/components/StarRating';
import type { Review } from '@/types';

interface ReviewCardProps {
  review: Review;
  showProduct?: boolean;
}

export default function ReviewCard({ review, showProduct = true }: ReviewCardProps) {
  const reviewerName = getMetafieldValue(review.metadata?.reviewer_name);
  const comment = getMetafieldValue(review.metadata?.comment);
  const rating = review.metadata?.rating ?? 0;
  const product = review.metadata?.product;

  return (
    <div className="bg-brand-card border border-brand-border rounded-xl p-6 card-hover">
      {/* Rating */}
      <div className="mb-4">
        <StarRating rating={rating} />
      </div>

      {/* Comment */}
      {comment && (
        <p className="text-gray-300 text-sm leading-relaxed mb-4 line-clamp-4">
          &ldquo;{comment}&rdquo;
        </p>
      )}

      {/* Footer */}
      <div className="flex items-center justify-between mt-auto pt-4 border-t border-brand-border">
        <div>
          <p className="text-sm font-semibold text-white">
            {reviewerName || 'Anonymous'}
          </p>
          {showProduct && product && (
            <Link
              href={`/products/${product.slug}`}
              className="text-xs text-fire-400 hover:text-fire-300 transition-colors"
            >
              {product.title}
            </Link>
          )}
        </div>
        <div className="text-2xl opacity-30">⭐</div>
      </div>
    </div>
  );
}