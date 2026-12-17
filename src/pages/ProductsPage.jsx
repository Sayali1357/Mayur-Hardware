import { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import ProductFilters from '../components/ProductFilters';
import ProductGrid from '../components/ProductGrid';
import { PRODUCTS, COLLECTIONS } from '../data/products';

export default function ProductsPage() {
  const [searchParams, setSearchParams] = useSearchParams();

  const initialCategory = searchParams.get('category') || 'All';
  const initialQuery = searchParams.get('q') || '';
  const initialCollection = searchParams.get('collection') || 'All';

  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [selectedCollection, setSelectedCollection] = useState(initialCollection);
  const [selectedSize, setSelectedSize] = useState('All');
  const [sortBy, setSortBy] = useState('code-asc');
  const [viewMode, setViewMode] = useState('collections');

  // Sync URL query parameters when navigating from Navbar or Category cards
  useEffect(() => {
    setSelectedCategory(searchParams.get('category') || 'All');
    setSearchQuery(searchParams.get('q') || '');
    setSelectedCollection(searchParams.get('collection') || 'All');
  }, [searchParams]);

  const handleReset = () => {
    setSearchQuery('');
    setSelectedCategory('All');
    setSelectedCollection('All');
    setSelectedSize('All');
    setSortBy('code-asc');
    setSearchParams({});
  };

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const filtered = PRODUCTS.filter((product) => {
      const matchesCategory =
        selectedCategory === 'All' ||
        product.category === selectedCategory ||
        product.categories?.includes(selectedCategory);

      const matchesCollection =
        selectedCollection === 'All' || product.collectionSlug === selectedCollection;

      const matchesSize = selectedSize === 'All' || product.size === selectedSize;

      const matchesQuery =
        query === '' ||
        product.name.toLowerCase().includes(query) ||
        (product.code && product.code.toLowerCase().includes(query)) ||
        product.collection.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query) ||
        (product.size && product.size.toLowerCase().includes(query));

      return matchesCategory && matchesCollection && matchesSize && matchesQuery;
    });

    return [...filtered].sort((a, b) => {
      if (sortBy === 'name-asc') return a.name.localeCompare(b.name);
      if (sortBy === 'name-desc') return b.name.localeCompare(a.name);

      const codeA = a.code ? parseInt(a.code, 10) : 99999;
      const codeB = b.code ? parseInt(b.code, 10) : 99999;
      if (sortBy === 'code-desc') {
        if (codeA !== codeB) return codeB - codeA;
        return b.name.localeCompare(a.name);
      }
      // default code-asc
      if (codeA !== codeB) return codeA - codeB;
      return a.name.localeCompare(b.name);
    });
  }, [searchQuery, selectedCategory, selectedCollection, selectedSize, sortBy]);

  // Group filtered products by Collection for Collection View
  const groupedCollections = useMemo(() => {
    return COLLECTIONS.map((col) => ({
      ...col,
      items: filteredProducts.filter((p) => p.collectionSlug === col.id),
    })).filter((group) => group.items.length > 0);
  }, [filteredProducts]);

  return (
    <div className="min-h-screen bg-[#F7F6F2]">
      {/* Page Header */}
      <section className="bg-[#0F131A] text-white py-14 sm:py-20 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.26em] text-[#D4AF37] mb-3">
              Complete Product Catalogue
            </span>
            <h1 className="font-serif-luxury text-3xl sm:text-5xl font-normal tracking-tight text-white">
              Mayur Hardware Catalogue
            </h1>
            <p className="text-sm sm:text-base text-white/70 mt-3 max-w-2xl font-light">
              Explore all 12 Padlock collections (Codes 5001–5028) alongside our Security Hardware
              and Door Fittings range. Filter by category, collection, size, or search by product
              code.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Catalogue Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <ProductFilters
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
          selectedCollection={selectedCollection}
          setSelectedCollection={setSelectedCollection}
          selectedSize={selectedSize}
          setSelectedSize={setSelectedSize}
          sortBy={sortBy}
          setSortBy={setSortBy}
          viewMode={viewMode}
          setViewMode={setViewMode}
          totalResults={filteredProducts.length}
          onReset={handleReset}
        />

        {filteredProducts.length === 0 ? (
          <ProductGrid products={[]} onResetFilters={handleReset} />
        ) : viewMode === 'collections' ? (
          <div className="space-y-12">
            {groupedCollections.map((group) => (
              <section key={group.id} aria-labelledby={`collection-${group.id}`}>
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-4 mb-6 border-b border-[#0F131A]/15">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5 mb-1.5">
                      <span className="px-2.5 py-0.5 bg-[#0F131A] text-[#D4AF37] text-[11px] font-semibold tracking-wider uppercase">
                        {group.codeRange}
                      </span>
                      <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0F131A]/60">
                        {group.category}
                      </span>
                    </div>
                    <h2
                      id={`collection-${group.id}`}
                      className="font-serif-luxury text-2xl sm:text-3xl font-normal text-[#0F131A]"
                    >
                      {group.name}
                    </h2>
                    <p className="text-xs sm:text-sm text-[#1A1C20]/70 mt-0.5">
                      {group.subtitle}
                    </p>
                  </div>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[#0F131A] bg-white px-3 py-1.5 border border-black/10 self-start sm:self-auto">
                    {group.items.length} {group.items.length === 1 ? 'variant' : 'variants'}
                  </span>
                </div>

                <ProductGrid products={group.items} onResetFilters={handleReset} />
              </section>
            ))}
          </div>
        ) : (
          <ProductGrid products={filteredProducts} onResetFilters={handleReset} />
        )}
      </div>
    </div>
  );
}
