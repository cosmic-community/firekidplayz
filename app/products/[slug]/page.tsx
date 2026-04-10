// app/products/[slug]/page.tsx
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getProductBySlug, getReviewsByProduct, getMetafieldValue } from '@/lib/cosmic';
import StarRating from '@/components/StarRating';
import ReviewCard from '@/components/ReviewCard';

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  if (!product) {
    return { title: 'Product Not Found | Firekidplayz' };
  }

  return {
    title: `${product.title} | Firekidplayz`,
    description: getMetafieldValue(product.metadata?.description) || `Shop ${product.title} at Firekidplayz`,
  };
}

export const revalidate = 60;

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const reviews = await getReviewsByProduct(product.id);

  const price = product.metadata?.price;
  const description = getMetafieldValue(product.metadata?.description);
  const inventoryStatus = getMetafieldValue(product.metadata?.inventory_status);
  const category = product.metadata?.category;
  const featuredImage = product.metadata?.featured_image;
  const gallery = product.metadata?.gallery;

  const averageRating = reviews.length > 0
    ? reviews.reduce((sum, r) => sum + (r.metadata?.rating ?? 0), 0) / reviews.length
    : 0;

  const isInStock = inventoryStatus?.toLowerCase() === 'in stock' || inventoryStatus?.toLowerCase() === 'available';

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Breadcrumbs */}
      <nav className="flex items-center gap-2 text-sm text-gray-400 mb-8">
        <Link href="/" className="hover:text-fire-400 transition-colors">Home</Link>
        <span>/</span>
        <Link href="/products" className="hover:text-fire-400 transition-colors">Products</Link>
        <span>/</span>
        <span className="text-gray-200">{product.title}</span>
      </nav>

      {/* Product Details */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
        {/* Image Section */}
        <div>
          {featuredImage ? (
            <div className="rounded-2xl overflow-hidden bg-brand-card border border-brand-border">
              <img
                src={`${featuredImage.imgix_url}?w=1200&h=1200&fit=crop&auto=format,compress`}
                alt={product.title}
                width={600}
                height={600}
                className="w-full h-auto object-cover"
              />
            </div>
          ) : (
            <div className="rounded-2xl bg-brand-card border border-brand-border aspect-square flex items-center justify-center">
              <span className="text-8xl">📦</span>
            </div>
          )}

          {/* Gallery */}
          {gallery && gallery.length > 0 && (
            <div className="grid grid-cols-4 gap-3 mt-4">
              {gallery.map((img, index) => (
                <div key={index} className="rounded-lg overflow-hidden bg-brand-card border border-brand-border aspect-square">
                  <img
                    src={`${img.imgix_url}?w=300&h=300&fit=crop&auto=format,compress`}
                    alt={`${product.title} gallery ${index + 1}`}
                    width={150}
                    height={150}
                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                  />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Product Info */}
        <div className="flex flex-col">
          {/* Category Badge */}
          {category && (
            <Link
              href={`/categories/${category.slug}`}
              className="inline-flex self-start items-center px-3 py-1 bg-fire-500/10 text-fire-400 text-sm font-medium rounded-full border border-fire-500/20 hover:border-fire-500/40 transition-colors mb-4"
            >
              {getMetafieldValue(category.metadata?.name) || category.title}
            </Link>
          )}

          <h1 className="text-3xl sm:text-4xl font-bold text-white mb-4">{product.title}</h1>

          {/* Rating */}
          {reviews.length > 0 && (
            <div className="flex items-center gap-3 mb-6">
              <StarRating rating={Math.round(averageRating)} />
              <span className="text-gray-400 text-sm">
                {averageRating.toFixed(1)} ({reviews.length} {reviews.length === 1 ? 'review' : 'reviews'})
              </span>
            </div>
          )}

          {/* Price */}
          {price !== undefined && price !== null && (
            <div className="mb-6">
              <span className="text-4xl font-bold fire-text">
                ${typeof price === 'number' ? price.toFixed(2) : price}
              </span>
            </div>
          )}

          {/* Inventory Status */}
          {inventoryStatus && (
            <div className="mb-6">
              <span
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold ${
                  isInStock
                    ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                    : 'bg-red-500/10 text-red-400 border border-red-500/20'
                }`}
              >
                <span className={`w-2 h-2 rounded-full ${isInStock ? 'bg-emerald-400' : 'bg-red-400'}`} />
                {inventoryStatus}
              </span>
            </div>
          )}

          {/* Description */}
          {description && (
            <div className="mb-8">
              <h3 className="text-lg font-semibold text-gray-200 mb-3">Description</h3>
              <p className="text-gray-400 leading-relaxed whitespace-pre-line">{description}</p>
            </div>
          )}

          {/* Content from rich text */}
          {product.content && (
            <div
              className="prose prose-invert prose-orange max-w-none mb-8 text-gray-400"
              dangerouslySetInnerHTML={{ __html: product.content }}
            />
          )}
        </div>
      </div>

      {/* Reviews Section */}
      <section>
        <h2 className="text-2xl sm:text-3xl font-bold mb-8">
          Customer <span className="fire-text">Reviews</span>
          {reviews.length > 0 && (
            <span className="text-lg font-normal text-gray-400 ml-3">({reviews.length})</span>
          )}
        </h2>

        {reviews.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {reviews.map((review) => (
              <ReviewCard key={review.id} review={review} showProduct={false} />
            ))}
          </div>
        ) : (
          <div className="bg-brand-card border border-brand-border rounded-xl p-10 text-center">
            <div className="text-4xl mb-3">⭐</div>
            <h3 className="text-lg font-semibold text-gray-300 mb-1">No reviews yet</h3>
            <p className="text-gray-500">Be the first to review this product!</p>
          </div>
        )}
      </section>
    </div>
  );
}