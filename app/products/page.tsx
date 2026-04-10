import type { Metadata } from 'next';
import { getProducts, getCategories, getMetafieldValue } from '@/lib/cosmic';
import ProductCard from '@/components/ProductCard';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Products | Firekidplayz',
  description: 'Browse our full collection of amazing products at Firekidplayz.',
};

export const revalidate = 60;

export default async function ProductsPage() {
  const [products, categories] = await Promise.all([
    getProducts(),
    getCategories(),
  ]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Page Header */}
      <div className="mb-12">
        <h1 className="text-4xl sm:text-5xl font-bold mb-4">
          All <span className="fire-text">Products</span>
        </h1>
        <p className="text-gray-400 text-lg">
          Discover our complete collection of {products.length} amazing products
        </p>
      </div>

      {/* Category Quick Links */}
      {categories.length > 0 && (
        <div className="mb-10">
          <div className="flex flex-wrap gap-3">
            <Link
              href="/products"
              className="px-4 py-2 bg-fire-500 text-white rounded-full text-sm font-medium transition-colors"
            >
              All Products
            </Link>
            {categories.map((cat) => (
              <Link
                key={cat.id}
                href={`/categories/${cat.slug}`}
                className="px-4 py-2 bg-brand-card border border-brand-border text-gray-300 rounded-full text-sm font-medium hover:border-fire-500/50 hover:text-fire-400 transition-colors"
              >
                {getMetafieldValue(cat.metadata?.name) || cat.title}
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Products Grid */}
      {products.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20">
          <div className="text-6xl mb-4">📦</div>
          <h3 className="text-xl font-semibold text-gray-300 mb-2">No products yet</h3>
          <p className="text-gray-500">Check back soon for amazing products!</p>
        </div>
      )}
    </div>
  );
}