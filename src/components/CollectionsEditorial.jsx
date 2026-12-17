import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const EDITORIAL_COLLECTIONS = [
  {
    id: 'signature-alto',
    title: 'Signature Alto',
    codeRange: 'Codes 5001 – 5007',
    sizes: '25mm, 35mm, 45mm, 50mm, 60mm, 65mm, 70mm',
    description:
      'Our classic rounded 7-lever padlock series spanning seven sizes for residential, commercial, and everyday locking needs.',
    image: '/images/products/signature-alto/signature-alto.png',
    to: '/products?collection=signature-alto',
  },
  {
    id: 'long-shackle',
    title: 'Long Shackle',
    codeRange: 'Codes 5008 – 5009',
    sizes: '50mm & 65mm · 5 Pcs Packing',
    description:
      'Extended shackle clearance crafted for gates, grilles, chains, and wider locking points where standard shackles fall short.',
    image: '/images/products/long-shackle/long-shackle-padlock.png',
    to: '/products?collection=long-shackle',
  },
  {
    id: 'allbest',
    title: 'Allbest',
    codeRange: 'Codes 5010 – 5013',
    sizes: '30mm, 40mm, 50mm, 65mm · Common Key Available',
    description:
      'Dependable everyday padlocks in four practical sizes, with Common Key availability in 50mm and 65mm.',
    image: '/images/products/allbest/allbest-padlocks.png',
    to: '/products?collection=allbest-padlocks',
  },
  {
    id: 'signature-gold',
    title: 'Signature Gold',
    codeRange: 'Codes 5014 – 5015',
    sizes: '50mm & 65mm · Double Locking',
    description:
      'Signature Gold Padlock featuring a Double Locking mechanism for reinforced shackle security.',
    image: '/images/products/signature-gold/signature-gold-padlock.png',
    to: '/products?collection=signature-gold',
  },
  {
    id: 'signature-silver',
    title: 'Signature Silver',
    codeRange: 'Codes 5016 – 5017',
    sizes: '50mm & 65mm · Double Locking',
    description:
      'Brushed metallic silver finish paired with Double Locking protection in 50mm and 65mm sizes.',
    image: '/images/products/signature-silver/signature-silver-padlock.png',
    to: '/products?collection=signature-silver',
  },
  {
    id: 'push-padlocks',
    title: 'Push Padlocks',
    codeRange: 'Codes 5018 – 5020',
    sizes: '50mm, 65mm & 69mm · Push Locking',
    description:
      'Effortless push-type locking including the Fighter Padlock Push Type (Double Locking with 4 Keys) and Allbest Push Padlock.',
    image: '/images/products/fighter/fighter-padlock-push.png',
    to: '/products?category=Push%20Padlocks',
  },
  {
    id: 'shutter-locks',
    title: 'Shutter Locks',
    codeRange: 'Codes 5021 – 5025',
    sizes: '65mm, 70mm, 75mm & 90mm',
    description:
      'Heavy-duty circular Shutter Lock MS and Allbest Shutter Lock Dimple Key models designed for commercial rolling shutters.',
    image: '/images/products/shutter-locks/shutter-lock-ms.png',
    to: '/products?category=Shutter%20Locks',
  },
  {
    id: 'dimple-key',
    title: 'Dimple Key Collection',
    codeRange: 'Codes 5024 – 5027',
    sizes: '62mm, 68mm, 70mm & 90mm · Double Locking',
    description:
      'Precision dimple-key shutter locks and round/square auto-locking push padlocks supplied with 4 dimple keys.',
    image: '/images/products/dimple-key/allbest-dimple-key-round-push.png',
    to: '/products?category=Dimple%20Key%20Locks',
  },
];

export default function CollectionsEditorial() {
  return (
    <section id="collections" className="bg-[#0F131A] text-white py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-16 sm:mb-24"
        >
          <p className="text-[11px] font-semibold tracking-[0.28em] uppercase text-[#D4AF37] mb-3">
            Curated Series
          </p>
          <h2 className="font-serif-luxury text-3xl sm:text-5xl font-normal text-white">
            Our Collections
          </h2>
          <div className="w-12 h-px bg-[#D4AF37] mx-auto mt-5" />
        </motion.div>

        {/* Alternating Full-Width Editorial Rows */}
        <div className="space-y-20 sm:space-y-28">
          {EDITORIAL_COLLECTIONS.map((col, idx) => {
            const isReversed = idx % 2 === 1;
            return (
              <div
                key={col.id}
                className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center"
              >
                {/* Image Block */}
                <motion.div
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.65, ease: 'easeOut' }}
                  className={`lg:col-span-6 ${isReversed ? 'lg:order-2' : 'lg:order-1'}`}
                >
                  <Link
                    to={col.to}
                    className="group block bg-white p-8 sm:p-12 overflow-hidden border border-white/10"
                  >
                    <img
                      src={col.image}
                      alt={col.title}
                      loading="lazy"
                      className="w-full h-64 sm:h-80 object-contain mx-auto transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  </Link>
                </motion.div>

                {/* Text Block */}
                <motion.div
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.65, delay: 0.1, ease: 'easeOut' }}
                  className={`lg:col-span-6 space-y-5 ${
                    isReversed ? 'lg:order-1 lg:pr-6' : 'lg:order-2 lg:pl-6'
                  }`}
                >
                  <div className="flex items-center gap-3 text-[11px] font-medium tracking-[0.22em] uppercase text-[#D4AF37]">
                    <span>0{idx + 1}</span>
                    <span className="w-6 h-px bg-[#D4AF37]/60" />
                    <span>{col.codeRange}</span>
                  </div>

                  <h3 className="font-serif-luxury text-3xl sm:text-4xl font-normal text-white">
                    {col.title}
                  </h3>

                  <p className="text-xs tracking-[0.16em] uppercase text-[#C0C5CE]">
                    {col.sizes}
                  </p>

                  <p className="text-sm sm:text-base text-white/70 leading-relaxed font-light max-w-lg">
                    {col.description}
                  </p>

                  <div className="pt-2">
                    <Link
                      to={col.to}
                      className="inline-flex items-center gap-3 px-6 py-3 border border-[#D4AF37]/60 hover:bg-[#D4AF37] text-[#D4AF37] hover:text-[#0F131A] text-[11px] font-semibold tracking-[0.2em] uppercase transition-all duration-300"
                    >
                      <span>Explore {col.title}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
