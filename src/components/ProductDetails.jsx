import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ChevronRight,
  MessageCircle,
  Package,
  Ruler,
  CheckCircle2,
  Hash,
  Layers,
} from 'lucide-react';
import ProductImage from './ProductImage';
import ProductCard from './ProductCard';
import { buildWhatsAppUrl } from '../config/siteConfig';
import { PRODUCTS } from '../data/products';

export default function ProductDetails({ product }) {
  const gallery =
    product.images && product.images.length > 0 ? product.images : [product.image];
  const [selectedImage, setSelectedImage] = useState(gallery[0]);

  useEffect(() => {
    setSelectedImage(gallery[0]);
  }, [product.id]);

  // Other size variants in the same collection
  const collectionVariants = PRODUCTS.filter(
    (p) => p.collectionSlug === product.collectionSlug && p.isBrochureItem
  );

  // Related products (same category or collection, excluding current)
  const relatedProducts = PRODUCTS.filter(
    (p) =>
      p.id !== product.id &&
      (p.category === product.category || p.collectionSlug === product.collectionSlug)
  ).slice(0, 4);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      {/* Breadcrumbs */}
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-[#222222]/65 mb-6">
        <Link to="/" className="hover:text-[#26384C] font-medium">
          Home
        </Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <Link to="/products" className="hover:text-[#26384C] font-medium">
          Products
        </Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <Link
          to={`/products?category=${encodeURIComponent(product.category)}`}
          className="hover:text-[#26384C] font-medium"
        >
          {product.category}
        </Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="text-[#26384C] font-semibold truncate">
          {product.name}
          {product.code ? ` (${product.code})` : ''}
        </span>
      </nav>

      {/* Main Detail Card */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="bg-white border border-black/10 overflow-hidden"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 p-5 sm:p-8 lg:p-10">
          {/* Image Gallery Column */}
          <div className="lg:col-span-6 space-y-4">
            <div className="group aspect-square w-full bg-[#F7F6F2]/70 border border-black/5 p-6 sm:p-10 flex items-center justify-center overflow-hidden">
              <ProductImage
                src={selectedImage}
                alt={product.name}
                className="w-full h-full bg-transparent"
              />
            </div>

            {gallery.length > 1 && (
              <div className="flex items-center gap-3 overflow-x-auto pb-1">
                {gallery.map((imgUrl, idx) => (
                  <button
                    key={imgUrl}
                    type="button"
                    onClick={() => setSelectedImage(imgUrl)}
                    className={`w-20 h-20 border-2 p-1.5 bg-white shrink-0 transition-all cursor-pointer ${
                      selectedImage === imgUrl
                        ? 'border-[#D4AF37]'
                        : 'border-black/10 hover:border-[#0F131A]/40'
                    }`}
                    aria-label={`View image ${idx + 1} of ${product.name}`}
                  >
                    <img
                      src={imgUrl}
                      alt={`${product.name} thumbnail ${idx + 1}`}
                      className="w-full h-full object-contain"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Info & Specifications Column */}
          <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
            <div className="space-y-5">
              {/* Tags */}
              <div className="flex flex-wrap items-center gap-2">
                {product.code && (
                  <span className="inline-flex items-center gap-1 px-3 py-1 bg-[#0F131A] text-[#D4AF37] text-xs font-semibold tracking-wider">
                    <Hash className="w-3.5 h-3.5" />
                    <span>Code: {product.code}</span>
                  </span>
                )}
                <span className="inline-flex items-center gap-1 px-3 py-1 bg-[#F7F6F2] text-[#0F131A] text-xs font-semibold border border-black/10">
                  <Layers className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <span>{product.category}</span>
                </span>
              </div>

              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#9A7B1C] mb-1">
                  {product.collection}
                </p>
                <h1 className="font-serif-luxury text-3xl sm:text-4xl font-normal text-[#0F131A] tracking-tight">
                  {product.name}
                </h1>
              </div>

              {product.description && (
                <p className="text-sm sm:text-base text-[#1A1C20]/75 leading-relaxed font-light">
                  {product.description}
                </p>
              )}

              {/* Specs Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-1">
                {product.code && (
                  <div className="p-3.5 bg-[#F7F6F2] border border-black/10">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-[#1A1C20]/55 block">
                      Product Code
                    </span>
                    <span className="text-base font-bold text-[#0F131A] mt-0.5 block">
                      {product.code}
                    </span>
                  </div>
                )}

                {product.size && (
                  <div className="p-3.5 bg-[#F7F6F2] border border-black/10">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-[#1A1C20]/55 flex items-center gap-1">
                      <Ruler className="w-3 h-3" /> Size
                    </span>
                    <span className="text-base font-bold text-[#0F131A] mt-0.5 block">
                      {product.size}
                    </span>
                  </div>
                )}

                {product.packing && (
                  <div className="p-3.5 bg-[#F7F6F2] border border-black/10">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-[#1A1C20]/55 flex items-center gap-1">
                      <Package className="w-3 h-3" /> Packing
                    </span>
                    <span className="text-base font-bold text-[#0F131A] mt-0.5 block">
                      {product.packing}
                    </span>
                  </div>
                )}
              </div>

              {/* Special Features */}
              {product.specialFeatures && product.specialFeatures.length > 0 && (
                <div className="pt-2">
                  <h2 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0F131A]/70 mb-2.5">
                    Special Features
                  </h2>
                  <ul className="space-y-2">
                    {product.specialFeatures.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-center gap-2.5 text-sm font-medium text-[#1A1C20]"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#D4AF37] shrink-0" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Collection Size Variants Switcher */}
              {collectionVariants.length > 1 && (
                <div className="pt-3 border-t border-black/10">
                  <h2 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0F131A]/70 mb-2.5">
                    Available Sizes in {product.collection}
                  </h2>
                  <div className="flex flex-wrap gap-2">
                    {collectionVariants.map((variant) => (
                      <Link
                        key={variant.id}
                        to={`/products/${variant.id}`}
                        className={`px-3 py-2 text-xs font-semibold border transition-all ${
                          variant.id === product.id
                            ? 'bg-[#0F131A] text-[#D4AF37] border-[#0F131A]'
                            : 'bg-white text-[#0F131A] border-black/15 hover:border-[#0F131A]'
                        }`}
                      >
                        {variant.size} ({variant.code})
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Enquiry Actions */}
            <div className="pt-5 border-t border-black/10 flex flex-col sm:flex-row gap-3">
              <a
                href={buildWhatsAppUrl(product)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2.5 px-6 py-4 bg-[#D4AF37] hover:bg-[#E5C158] text-[#0F131A] font-semibold text-xs tracking-[0.2em] uppercase transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Enquire Now on WhatsApp</span>
              </a>

              <Link
                to="/products"
                className="inline-flex items-center justify-center gap-2 px-5 py-4 border border-black/20 hover:border-[#0F131A] text-[#0F131A] font-semibold text-xs tracking-[0.16em] uppercase transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back to Catalogue</span>
              </Link>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="mt-14">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-[#26384C]">
                Related Products
              </h2>
              <p className="text-xs sm:text-sm text-[#222222]/65 mt-0.5">
                More products from {product.category}
              </p>
            </div>
            <Link
              to={`/products?category=${encodeURIComponent(product.category)}`}
              className="text-xs sm:text-sm font-bold text-[#26384C] hover:underline"
            >
              View All
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-6">
            {relatedProducts.map((rel, idx) => (
              <ProductCard key={rel.id} product={rel} index={idx} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
