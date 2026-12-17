import { SearchX, RotateCcw } from 'lucide-react';
import ProductCard from './ProductCard';

export default function ProductGrid({
  products,
  onResetFilters,
  showCollectionSizes = false,
  allProducts = [],
}) {
  if (!products || products.length === 0) {
    return (
      <div className="bg-white rounded-2xl border border-slate-200 p-10 sm:p-16 text-center">
        <div className="w-16 h-16 rounded-2xl bg-[#F4F5F7] text-[#26384C] flex items-center justify-center mx-auto mb-4">
          <SearchX className="w-8 h-8" />
        </div>
        <h3 className="text-lg font-bold text-[#26384C]">No matching products found</h3>
        <p className="text-sm text-[#222222]/70 mt-1.5 max-w-md mx-auto">
          Try searching with another product name, code (e.g. 5001–5028), or reset the active
          category and size filters.
        </p>
        {onResetFilters && (
          <button
            type="button"
            onClick={onResetFilters}
            className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#26384C] hover:bg-[#1B2938] text-white font-semibold text-sm transition-colors cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Reset All Filters</span>
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-6">
      {products.map((product, index) => {
        let availableSizes = null;
        if (showCollectionSizes && allProducts.length > 0 && product.collectionSlug) {
          const sizes = allProducts
            .filter((p) => p.collectionSlug === product.collectionSlug && p.size)
            .map((p) => p.size);
          if (sizes.length > 1) {
            availableSizes = sizes.join(', ');
          }
        }
        return (
          <ProductCard
            key={product.id}
            product={product}
            availableSizes={availableSizes}
            index={index}
          />
        );
      })}
    </div>
  );
}
