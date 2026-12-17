import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { PRODUCTS } from '../data/products';

export default function FeaturedShowcase() {
  const scrollRef = useRef(null);
  const featured = PRODUCTS.filter((p) => p.featured);

  const scrollByAmount = (direction) => {
    if (!scrollRef.current) return;
    const offset = direction === 'left' ? -360 : 360;
    scrollRef.current.scrollBy({ left: offset, behavior: 'smooth' });
  };

  return (
    <section className="bg-white text-[#1A1C20] py-20 sm:py-28 border-y border-black/5">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        {/* Header + Controls */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.28em] uppercase text-[#9A7B1C] mb-3">
              Signature Pieces
            </p>
            <h2 className="font-serif-luxury text-3xl sm:text-5xl font-normal text-[#161E2B]">
              Featured Products
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => scrollByAmount('left')}
              aria-label="Scroll left"
              className="w-10 h-10 border border-black/15 hover:border-[#161E2B] flex items-center justify-center text-[#161E2B] transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollByAmount('right')}
              aria-label="Scroll right"
              className="w-10 h-10 border border-black/15 hover:border-[#161E2B] flex items-center justify-center text-[#161E2B] transition-colors cursor-pointer"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Horizontal Showcase Strip */}
        <div
          ref={scrollRef}
          className="flex gap-6 overflow-x-auto pb-6 snap-x snap-mandatory scroll-smooth"
        >
          {featured.map((product, idx) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: Math.min(idx * 0.06, 0.25) }}
              className="min-w-[270px] sm:min-w-[320px] snap-start group"
            >
              <Link to={`/products/${product.id}`} className="block">
                <div className="aspect-[4/4] bg-[#F7F6F2] p-8 flex items-center justify-center overflow-hidden border border-black/5">
                  <img
                    src={product.image}
                    alt={product.name}
                    loading="lazy"
                    className="w-full h-full object-contain transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>

                <div className="pt-4 flex items-baseline justify-between gap-3">
                  <div>
                    <h3 className="font-serif-luxury text-xl text-[#161E2B] group-hover:text-[#9A7B1C] transition-colors">
                      {product.name}
                    </h3>
                    <p className="text-[11px] tracking-[0.16em] uppercase text-[#1A1C20]/55 mt-0.5">
                      {product.size} &middot; {product.packing}
                    </p>
                  </div>
                  {product.code && (
                    <span className="text-xs font-semibold tracking-[0.16em] text-[#9A7B1C] shrink-0">
                      #{product.code}
                    </span>
                  )}
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        <div className="mt-8 text-center sm:text-left">
          <Link
            to="/products"
            className="inline-flex items-center gap-3 px-6 py-3 bg-[#161E2B] hover:bg-[#0F131A] text-white text-[11px] font-semibold tracking-[0.22em] uppercase transition-colors"
          >
            <span>View All 28 Brochure Codes &amp; Hardware</span>
            <ArrowRight className="w-3.5 h-3.5 text-[#D4AF37]" />
          </Link>
        </div>
      </div>
    </section>
  );
}
