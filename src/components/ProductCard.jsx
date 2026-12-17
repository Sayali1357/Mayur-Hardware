import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Eye, MessageCircle, Package, Ruler } from 'lucide-react';
import ProductImage from './ProductImage';
import { buildWhatsAppUrl } from '../config/siteConfig';

export default function ProductCard({ product, availableSizes = null, index = 0 }) {
  const sizeText = availableSizes || product.size;

  return (
    <motion.article
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.35, delay: Math.min(index * 0.04, 0.25) }}
      className="group bg-white border border-black/10 hover:border-[#D4AF37] transition-all duration-300 flex flex-col overflow-hidden"
    >
      {/* Image Container */}
      <Link
        to={`/products/${product.id}`}
        className="relative block p-3 sm:p-4 bg-white border-b border-black/5"
      >
        <div className="aspect-square w-full bg-[#F7F6F2]/70 p-2 sm:p-3 flex items-center justify-center overflow-hidden">
          <ProductImage
            src={product.image}
            alt={`${product.name}${product.code ? ` - ${product.code}` : ''}`}
            className="w-full h-full bg-transparent"
          />
        </div>

        {/* Code Badge */}
        {product.code && (
          <span className="absolute top-3 left-3 sm:top-4 sm:left-4 px-2 sm:px-2.5 py-0.5 sm:py-1 bg-[#0F131A] text-[#D4AF37] text-[10px] sm:text-[11px] font-semibold tracking-wider">
            #{product.code}
          </span>
        )}

        {/* Feature Badge */}
        {product.specialFeatures && product.specialFeatures.length > 0 && (
          <span className="hidden sm:inline-block absolute bottom-4 right-4 px-2 py-0.5 bg-[#D4AF37] text-[#0F131A] text-[10px] font-semibold tracking-wide">
            {product.specialFeatures[0]}
          </span>
        )}
      </Link>

      {/* Card Body */}
      <div className="p-3 sm:p-5 flex-1 flex flex-col justify-between gap-3">
        <div>
          <p className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.16em] text-[#9A7B1C] mb-1 truncate">
            {product.category}
          </p>

          <Link to={`/products/${product.id}`} className="block">
            <h3 className="font-serif-luxury text-base sm:text-xl text-[#0F131A] group-hover:text-[#9A7B1C] leading-snug line-clamp-2 min-h-[2.5rem] sm:min-h-[3rem] transition-colors">
              {product.name}
            </h3>
          </Link>

          {/* Specs rows */}
          <div className="mt-2.5 space-y-1.5 text-[11px] sm:text-xs text-[#1A1C20]/80">
            {sizeText && (
              <div className="flex items-center gap-1.5">
                <Ruler className="w-3.5 h-3.5 text-[#0F131A]/60 shrink-0" />
                <span className="text-[#1A1C20]/55">Size:</span>
                <span className="font-semibold text-[#0F131A] truncate">{sizeText}</span>
              </div>
            )}

            {product.packing && (
              <div className="flex items-center gap-1.5">
                <Package className="w-3.5 h-3.5 text-[#0F131A]/60 shrink-0" />
                <span className="text-[#1A1C20]/55">Packing:</span>
                <span className="font-semibold text-[#0F131A]">{product.packing}</span>
              </div>
            )}

            {!sizeText && !product.packing && (
              <p className="text-[11px] text-[#1A1C20]/55 italic">
                Specifications available on enquiry
              </p>
            )}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-3 border-t border-black/5">
          <Link
            to={`/products/${product.id}`}
            className="inline-flex items-center justify-center gap-1.5 py-2 px-2.5 border border-[#0F131A]/25 text-[#0F131A] hover:bg-[#0F131A] hover:text-white font-semibold text-[11px] tracking-wider uppercase transition-colors"
          >
            <Eye className="w-3.5 h-3.5 shrink-0" />
            <span>Details</span>
          </Link>

          <a
            href={buildWhatsAppUrl(product)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 py-2 px-2.5 bg-[#D4AF37] hover:bg-[#E5C158] text-[#0F131A] font-semibold text-[11px] tracking-wider uppercase transition-colors"
          >
            <MessageCircle className="w-3.5 h-3.5 shrink-0" />
            <span>Enquire</span>
          </a>
        </div>
      </div>
    </motion.article>
  );
}
