// app/categories/[slug]/page.tsx
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getCategoryBySlug, getProductsByCategory, getMetafieldValue } from '@/lib/cosmic';
import ProductCard from '@/components/ProductCard';

interface CategoryPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const category = await getCategoryBySlug(slug);

  if (!category) {
    return { title: 'Category Not Found | Firekidplayz' };
  }

  const categoryName = getMetafieldValue(category.metadata?.name) || category.title;

  return {
    title: `${categoryName} | Firekidplayz`,
    description: getMetafieldValue(category.metadata?.description) || `Browse ${categoryName} products at Firekidplayz`,
  };
}

export const revalidate = 60;

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { slug } = await params;
  const category = await getCategoryBySlug(slug);

  if (!category) {
    notFound();
  }

  const products = await getProductsByCategory(category.id);

  const categoryName = getMetafieldValue(category.metadata?.name) || category.title;
  const categoryDescription = getMetafieldValue(category.metadata?.description);
  const categoryImage = category.metadata?.image;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Breadcrumbs */}
      <nav className="flex items-center gap-2 text-sm text-gray-400 mb-8">
        <Link href="/" className="hover:text-fire-400 transition-colors">Home</Link>
        <span>/</span>
        <Link href="/categories" className="hover:text-fire-400 transition-colors">Categories</Link>
        <span>/</span>
        <span className="text-gray-200">{categoryName}</span>
      </nav>

      {/* Category Header */}
      <div className="relative rounded-2xl overflow-hidden mb-12">
        {categoryImage ? (
          <div className="relative h-64 sm:h-80">
            <img
              src={`${categoryImage.imgix_url}?w=1600&h=640&fit=crop&auto=format,compress`}
              alt={categoryName}
              width={1600}
              height={640}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-darker via-brand-darker/50 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-8">
              <h1 className="text-4xl sm:text-5xl font-bold text-white mb-2">{categoryName}</h1>
              {categoryDescription && (
                <p className="text-gray-300 text-lg max-w-2xl">{categoryDescription}</p>
              )}
              <p className="text-fire-400 font-medium mt-2">
                {products.length} {products.length === 1 ? 'product' : 'products'}
              </p>
            </div>
          </div>
        ) : (
          <div className="bg-brand-card border border-brand-border p-8 sm:p-12">
            <h1 className="text-4xl sm:text-5xl font-bold mb-2">
              <span className="fire-text">{categoryName}</span>
            </h1>
            {categoryDescription && (
              <p className="text-gray-400 text-lg max-w-2xl mt-2">{categoryDescription}</p>
            )}
            <p className="text-fire-400 font-medium mt-3">
              {products.length} {products.length === 1 ? 'product' : 'products'}
            </p>
          </div>
        )}
      </div>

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
          <h3 className="text-xl font-semibold text-gray-300 mb-2">No products in this category</h3>
          <p className="text-gray-500 mb-6">Products will appear here once they are added to this category.</p>
          <Link
            href="/products"
            className="inline-flex items-center gap-2 text-fire-400 hover:text-fire-300 font-medium"
          >
            ← Browse all products
          </Link>
        </div>
      )}
    </div>
  );
}