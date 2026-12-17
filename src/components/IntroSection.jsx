import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export default function IntroSection() {
  return (
    <section className="bg-[#F7F6F2] text-[#1A1C20] py-20 sm:py-28 lg:py-32">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Editorial Copy */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="lg:col-span-5 space-y-6"
          >
            <p className="text-[11px] font-semibold tracking-[0.28em] uppercase text-[#9A7B1C]">
              Introduction
            </p>
            <h2 className="font-serif-luxury text-3xl sm:text-5xl font-normal text-[#161E2B] leading-[1.12]">
              Designed for Security. Built for Reliability.
            </h2>
            <div className="w-12 h-px bg-[#D4AF37]" />
            <p className="text-sm sm:text-base text-[#1A1C20]/75 leading-relaxed font-light">
              Mayur Hardware presents an architectural range of padlocks, shutter locks, dimple
              key mechanisms, and door security fittings. Every model is catalogued with clear
              sizing, packing standards, and dependable everyday locking performance.
            </p>
            <div className="pt-2">
              <Link
                to="/products"
                className="inline-flex items-center gap-3 text-[11px] font-semibold tracking-[0.22em] uppercase text-[#161E2B] hover:text-[#9A7B1C] transition-colors group"
              >
                <span>View Complete Catalogue</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1.5" />
              </Link>
            </div>
          </motion.div>

          {/* Large Editorial Product Photograph */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="lg:col-span-7"
          >
            <div className="relative bg-white p-8 sm:p-14 border border-black/5 overflow-hidden">
              <img
                src="/images/products/dimple-key/allbest-shutter-lock-dimple-key.png"
                alt="Mayur Hardware Dimple Key Shutter Lock"
                className="w-full max-h-[420px] object-contain mx-auto"
              />
              <div className="mt-6 pt-5 border-t border-black/10 flex items-center justify-between text-[11px] tracking-[0.18em] uppercase text-[#1A1C20]/60">
                <span>Allbest Shutter Lock Dimple Key</span>
                <span className="text-[#9A7B1C] font-semibold">Codes 5024 – 5025</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
