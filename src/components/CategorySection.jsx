import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { CATEGORIES, getProductsByCategory } from '../data/products';
import ProductImage from './ProductImage';

export default function CategorySection() {
  return (
    <section id="categories" className="py-16 sm:py-20 bg-[#F4F5F7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#26384C] bg-[#FFC629] px-3 py-1 rounded-full mb-3">
              Product Categories
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#26384C] tracking-tight">
              Browse by Category
            </h2>
            <p className="text-sm sm:text-base text-[#222222]/75 mt-2 max-w-2xl">
              Select a category below to view available sizes, packing quantities, and locking
              mechanisms.
            </p>
          </div>
          <Link
            to="/products"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#26384C] hover:text-[#1B2938] group"
          >
            <span>View All Products</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
          {CATEGORIES.map((cat, idx) => {
            const count = getProductsByCategory(cat.slug).length;
            return (
              <motion.div
                key={cat.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className="group bg-white rounded-2xl border border-slate-200/80 shadow-sm hover:shadow-xl hover:border-[#FFC629] transition-all duration-300 flex flex-col overflow-hidden"
              >
                <Link
                  to={`/products?category=${encodeURIComponent(cat.slug)}`}
                  className="block p-4 bg-white"
                >
                  <div className="aspect-[4/3] w-full rounded-xl bg-[#F4F5F7]/60 p-3 flex items-center justify-center overflow-hidden">
                    <ProductImage
                      src={cat.image}
                      alt={cat.name}
                      className="w-full h-full bg-transparent"
                    />
                  </div>
                </Link>

                <div className="px-5 pb-5 pt-2 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <h3 className="text-base font-bold text-[#26384C] group-hover:text-[#1B2938]">
                        {cat.name}
                      </h3>
                      <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-[#F4F5F7] text-[#26384C]">
                        {count} items
                      </span>
                    </div>
                    <p className="text-xs text-[#222222]/70 leading-relaxed line-clamp-2 mb-4">
                      {cat.description}
                    </p>
                  </div>

                  <Link
                    to={`/products?category=${encodeURIComponent(cat.slug)}`}
                    className="inline-flex items-center justify-center gap-2 w-full py-2.5 px-3 rounded-xl bg-[#26384C] group-hover:bg-[#FFC629] text-white group-hover:text-[#26384C] font-semibold text-xs transition-colors duration-200"
                  >
                    <span>Explore Products</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
