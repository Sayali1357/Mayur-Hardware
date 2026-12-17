import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="bg-[#F7F6F2] text-[#1A1C20] py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Editorial Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-6"
          >
            <div className="bg-white p-8 sm:p-12 border border-black/5">
              <img
                src="/images/products/dimple-key/allbest-dimple-key-square-push.png"
                alt="Mayur Hardware Craftsmanship"
                loading="lazy"
                className="w-full max-h-[380px] object-contain mx-auto"
              />
            </div>
          </motion.div>

          {/* Editorial Copy */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65 }}
            className="lg:col-span-6 space-y-6"
          >
            <p className="text-[11px] font-semibold tracking-[0.28em] uppercase text-[#9A7B1C]">
              About Mayur Hardware
            </p>
            <h2 className="font-serif-luxury text-3xl sm:text-5xl font-normal text-[#161E2B] leading-[1.12]">
              Your Trusted Hardware Partner
            </h2>
            <div className="w-12 h-px bg-[#D4AF37]" />
            <p className="text-base sm:text-lg text-[#1A1C20]/80 leading-relaxed font-light">
              Mayur Hardware offers a collection of padlocks and security hardware products with a
              focus on quality, reliability and customer satisfaction.
            </p>
            <p className="text-sm text-[#1A1C20]/65 leading-relaxed font-light">
              From compact 25mm padlocks and long-shackle models to double-locking dimple key
              shutter locks and door fittings, every product is presented with clear specifications
              and direct WhatsApp enquiry support.
            </p>

            <div className="pt-2">
              <Link
                to="/products"
                className="inline-flex items-center gap-3 text-[11px] font-semibold tracking-[0.22em] uppercase text-[#161E2B] hover:text-[#9A7B1C] transition-colors group"
              >
                <span>Explore Full Catalogue</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1.5" />
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
