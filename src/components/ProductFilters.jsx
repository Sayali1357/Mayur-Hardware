import { Search, SlidersHorizontal, RotateCcw, LayoutGrid, Layers } from 'lucide-react';
import { CATEGORIES, COLLECTIONS, ALL_SIZES } from '../data/products';

export default function ProductFilters({
  searchQuery,
  setSearchQuery,
  selectedCategory,
  setSelectedCategory,
  selectedCollection,
  setSelectedCollection,
  selectedSize,
  setSelectedSize,
  sortBy,
  setSortBy,
  viewMode,
  setViewMode,
  totalResults,
  onReset,
}) {
  const hasActiveFilters =
    searchQuery.trim() !== '' ||
    selectedCategory !== 'All' ||
    selectedCollection !== 'All' ||
    selectedSize !== 'All';

  return (
    <div className="bg-white border border-black/10 p-4 sm:p-6 mb-8 space-y-5">
      {/* Top Row: Search + View Mode */}
      <div className="flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-[#0F131A]/45 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by product name or code (e.g. 5001, Alto, Shutter Lock, Dimple)..."
            aria-label="Search products by name or code"
            className="w-full pl-10 pr-4 py-2.5 bg-[#F7F6F2] border border-black/10 focus:border-[#0F131A] focus:bg-white focus:outline-none text-sm text-[#1A1C20] placeholder:text-[#1A1C20]/45 transition-colors"
          />
        </div>

        <div className="flex items-center gap-2 self-end md:self-auto">
          <div className="inline-flex bg-[#F7F6F2] p-1 border border-black/10">
            <button
              type="button"
              onClick={() => setViewMode('collections')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold tracking-wide transition-colors cursor-pointer ${
                viewMode === 'collections'
                  ? 'bg-[#0F131A] text-[#D4AF37]'
                  : 'text-[#1A1C20]/70 hover:text-[#0F131A]'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>By Collection</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode('grid')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold tracking-wide transition-colors cursor-pointer ${
                viewMode === 'grid'
                  ? 'bg-[#0F131A] text-[#D4AF37]'
                  : 'text-[#1A1C20]/70 hover:text-[#0F131A]'
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              <span>Grid View</span>
            </button>
          </div>
        </div>
      </div>

      {/* Category Pills */}
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => {
            setSelectedCategory('All');
            setSelectedCollection('All');
          }}
          className={`px-3.5 py-1.5 text-xs font-semibold tracking-wide transition-all cursor-pointer border ${
            selectedCategory === 'All'
              ? 'bg-[#0F131A] text-[#D4AF37] border-[#0F131A]'
              : 'bg-[#F7F6F2] text-[#1A1C20]/80 border-black/10 hover:border-[#0F131A]/40'
          }`}
        >
          All Products
        </button>
        {CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            type="button"
            onClick={() => {
              setSelectedCategory(cat.slug);
              setSelectedCollection('All');
            }}
            className={`px-3.5 py-1.5 text-xs font-semibold tracking-wide transition-all cursor-pointer border ${
              selectedCategory === cat.slug
                ? 'bg-[#0F131A] text-[#D4AF37] border-[#0F131A]'
                : 'bg-[#F7F6F2] text-[#1A1C20]/80 border-black/10 hover:border-[#0F131A]/40'
            }`}
          >
            {cat.name}
          </button>
        ))}
      </div>

      {/* Filter Selects + Result Summary */}
      <div className="pt-4 border-t border-black/10 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 flex-1">
          <div className="flex flex-col gap-1">
            <label
              htmlFor="collection-filter"
              className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#0F131A]/65"
            >
              Collection
            </label>
            <select
              id="collection-filter"
              value={selectedCollection}
              onChange={(e) => setSelectedCollection(e.target.value)}
              className="w-full px-3 py-2 bg-[#F7F6F2] border border-black/10 text-xs sm:text-sm text-[#1A1C20] font-medium focus:border-[#0F131A] focus:outline-none"
            >
              <option value="All">All Collections</option>
              {COLLECTIONS.map((col) => (
                <option key={col.id} value={col.id}>
                  {col.name} ({col.codeRange})
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-col gap-1">
            <label
              htmlFor="size-filter"
              className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#0F131A]/65"
            >
              Size
            </label>
            <select
              id="size-filter"
              value={selectedSize}
              onChange={(e) => setSelectedSize(e.target.value)}
              className="w-full px-3 py-2 bg-[#F7F6F2] border border-black/10 text-xs sm:text-sm text-[#1A1C20] font-medium focus:border-[#0F131A] focus:outline-none"
            >
              <option value="All">All Sizes</option>
              {ALL_SIZES.map((sz) => (
                <option key={sz} value={sz}>
                  {sz}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-col gap-1">
            <label
              htmlFor="sort-filter"
              className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#0F131A]/65"
            >
              Sort By
            </label>
            <select
              id="sort-filter"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="w-full px-3 py-2 bg-[#F7F6F2] border border-black/10 text-xs sm:text-sm text-[#1A1C20] font-medium focus:border-[#0F131A] focus:outline-none"
            >
              <option value="code-asc">Code: Low to High (5001–5028)</option>
              <option value="code-desc">Code: High to Low</option>
              <option value="name-asc">Name: A to Z</option>
              <option value="name-desc">Name: Z to A</option>
            </select>
          </div>
        </div>

        <div className="flex items-center justify-between lg:justify-end gap-4 pt-2 lg:pt-4">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F131A]">
            <SlidersHorizontal className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>
              Showing <strong className="font-bold">{totalResults}</strong>{' '}
              {totalResults === 1 ? 'product' : 'products'}
            </span>
          </div>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={onReset}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#F7F6F2] hover:bg-black/10 text-[#0F131A] border border-black/10 text-xs font-semibold transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
