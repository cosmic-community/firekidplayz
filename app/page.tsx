import Link from 'next/link';
import { getProducts, getCategories, getReviews, getMetafieldValue } from '@/lib/cosmic';
import ProductCard from '@/components/ProductCard';
import CategoryCard from '@/components/CategoryCard';
import ReviewCard from '@/components/ReviewCard';

export const revalidate = 60;

export default async function HomePage() {
  const [products, categories, reviews] = await Promise.all([
    getProducts(),
    getCategories(),
    getReviews(),
  ]);

  const featuredProducts = products.slice(0, 4);
  const latestReviews = reviews.slice(0, 3);

  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-fire-950 via-brand-darker to-brand-dark" />
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-20 left-10 w-72 h-72 bg-fire-500 rounded-full filter blur-[120px] animate-pulse-slow" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-fire-600 rounded-full filter blur-[150px] animate-pulse-slow" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32 lg:py-40">
          <div className="text-center">
            <h1 className="text-5xl sm:text-6xl lg:text-8xl font-black tracking-tight mb-6">
              <span className="fire-text">FIREKIDPLAYZ</span>
            </h1>
            <p className="text-xl sm:text-2xl text-gray-300 max-w-2xl mx-auto mb-10 font-light">
              Shop the hottest products. Unbeatable quality, unbeatable prices.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/products"
                className="inline-flex items-center justify-center px-8 py-4 text-lg font-semibold text-white bg-fire-gradient rounded-xl hover:opacity-90 transition-opacity shadow-lg shadow-fire-500/25"
              >
                🔥 Shop Now
              </Link>
              <Link
                href="/categories"
                className="inline-flex items-center justify-center px-8 py-4 text-lg font-semibold text-white border-2 border-fire-500/30 rounded-xl hover:border-fire-500/60 hover:bg-fire-500/10 transition-all"
              >
                Browse Categories
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      {featuredProducts.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="flex items-center justify-between mb-10">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold">
                <span className="fire-text">Featured</span> Products
              </h2>
              <p className="text-gray-400 mt-2">Our hottest picks for you</p>
            </div>
            <Link
              href="/products"
              className="hidden sm:inline-flex items-center gap-2 text-fire-400 hover:text-fire-300 font-medium transition-colors"
            >
              View All
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          <div className="sm:hidden mt-8 text-center">
            <Link
              href="/products"
              className="inline-flex items-center gap-2 text-fire-400 hover:text-fire-300 font-medium"
            >
              View All Products →
            </Link>
          </div>
        </section>
      )}

      {/* Categories */}
      {categories.length > 0 && (
        <section className="bg-brand-dark/50 py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold">
                Shop by <span className="fire-text">Category</span>
              </h2>
              <p className="text-gray-400 mt-2">Find exactly what you&apos;re looking for</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {categories.map((category) => (
                <CategoryCard key={category.id} category={category} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Reviews */}
      {latestReviews.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="flex items-center justify-between mb-10">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold">
                Customer <span className="fire-text">Reviews</span>
              </h2>
              <p className="text-gray-400 mt-2">What our customers are saying</p>
            </div>
            <Link
              href="/reviews"
              className="hidden sm:inline-flex items-center gap-2 text-fire-400 hover:text-fire-300 font-medium transition-colors"
            >
              All Reviews
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {latestReviews.map((review) => (
              <ReviewCard key={review.id} review={review} />
            ))}
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className="bg-fire-gradient py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Ready to find your next favorite product?
          </h2>
          <p className="text-fire-100 text-lg mb-8 max-w-2xl mx-auto">
            Browse our full catalog and discover amazing deals on top-quality products.
          </p>
          <Link
            href="/products"
            className="inline-flex items-center justify-center px-8 py-4 text-lg font-semibold bg-white text-fire-700 rounded-xl hover:bg-fire-50 transition-colors shadow-lg"
          >
            Explore Products
          </Link>
        </div>
      </section>
    </div>
  );
}