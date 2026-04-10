import Link from 'next/link';
import { getMetafieldValue } from '@/lib/cosmic';
import type { ProductCategory } from '@/types';

interface CategoryCardProps {
  category: ProductCategory;
}

export default function CategoryCard({ category }: CategoryCardProps) {
  const categoryName = getMetafieldValue(category.metadata?.name) || category.title;
  const description = getMetafieldValue(category.metadata?.description);
  const image = category.metadata?.image;

  return (
    <Link href={`/categories/${category.slug}`} className="group block">
      <div className="relative rounded-xl overflow-hidden card-hover bg-brand-card border border-brand-border h-64 sm:h-72">
        {image ? (
          <>
            <img
              src={`${image.imgix_url}?w=800&h=600&fit=crop&auto=format,compress`}
              alt={categoryName}
              width={400}
              height={300}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-darker via-brand-darker/40 to-transparent" />
          </>
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-fire-900/50 to-brand-dark" />
        )}

        <div className="absolute bottom-0 left-0 right-0 p-6">
          <h3 className="text-xl font-bold text-white group-hover:text-fire-400 transition-colors mb-1">
            {categoryName}
          </h3>
          {description && (
            <p className="text-gray-300 text-sm line-clamp-2">{description}</p>
          )}
          <div className="mt-3 flex items-center gap-1 text-fire-400 text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity">
            Browse products
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </div>
        </div>
      </div>
    </Link>
  );
}