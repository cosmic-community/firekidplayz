import Link from 'next/link';
import { getMetafieldValue } from '@/lib/cosmic';
import type { Product } from '@/types';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const featuredImage = product.metadata?.featured_image;
  const price = product.metadata?.price;
  const inventoryStatus = getMetafieldValue(product.metadata?.inventory_status);
  const category = product.metadata?.category;

  const isInStock = inventoryStatus?.toLowerCase() === 'in stock' || inventoryStatus?.toLowerCase() === 'available';

  return (
    <Link href={`/products/${product.slug}`} className="group block">
      <div className="bg-brand-card border border-brand-border rounded-xl overflow-hidden card-hover">
        {/* Image */}
        <div className="relative aspect-square overflow-hidden bg-brand-dark">
          {featuredImage ? (
            <img
              src={`${featuredImage.imgix_url}?w=600&h=600&fit=crop&auto=format,compress`}
              alt={product.title}
              width={300}
              height={300}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <span className="text-6xl opacity-50">📦</span>
            </div>
          )}

          {/* Inventory Badge */}
          {inventoryStatus && (
            <div className="absolute top-3 right-3">
              <span
                className={`px-2.5 py-1 text-xs font-semibold rounded-full ${
                  isInStock
                    ? 'bg-emerald-500/90 text-white'
                    : 'bg-red-500/90 text-white'
                }`}
              >
                {inventoryStatus}
              </span>
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-4">
          {/* Category */}
          {category && (
            <span className="text-xs font-medium text-fire-400 uppercase tracking-wide">
              {getMetafieldValue(category.metadata?.name) || category.title}
            </span>
          )}

          {/* Title */}
          <h3 className="text-base font-semibold text-white mt-1 group-hover:text-fire-400 transition-colors line-clamp-2">
            {product.title}
          </h3>

          {/* Price */}
          {price !== undefined && price !== null && (
            <div className="mt-2">
              <span className="text-lg font-bold fire-text">
                ${typeof price === 'number' ? price.toFixed(2) : price}
              </span>
            </div>
          )}
        </div>
      </div>
    </Link>
  );
}