import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function Hero() {
  return (
    <section className="relative h-screen min-h-[680px] w-full overflow-hidden bg-[#0A0D12] flex items-center justify-center">
      {/* Full-Screen Photographic Background with Subtle Zoom */}
      <motion.div
        initial={{ scale: 1.08, opacity: 0.85 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0"
      >
        <img
          src="/images/hero/hero.png"
          alt="Mayur Hardware Luxury Padlock Collection"
          className="w-full h-full object-cover object-center saturate-[0.52] contrast-[1.08] brightness-[0.72]"
        />
      </motion.div>

      {/* Subtle Dark Cinematic Vignette & Gradient Overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at center, rgba(10,13,18,0.42) 0%, rgba(10,13,18,0.72) 70%, rgba(10,13,18,0.88) 100%)',
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#0A0D12]/65 via-transparent to-[#0A0D12]/80 pointer-events-none" />

      {/* Centered Luxury Typography */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center flex flex-col items-center">
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2, ease: 'easeOut' }}
          className="text-[11px] sm:text-xs font-medium tracking-[0.32em] uppercase text-[#D4AF37] mb-5"
        >
          Premium Padlocks &amp; Security Hardware
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.35, ease: 'easeOut' }}
          className="font-serif-luxury text-4xl sm:text-6xl lg:text-7xl font-normal tracking-tight text-white leading-[1.08] mb-5"
        >
          Strength in Every Detail.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.5, ease: 'easeOut' }}
          className="text-sm sm:text-base font-light text-white/75 tracking-wide max-w-md mb-9"
        >
          Discover our collection of quality-crafted security solutions.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.65, ease: 'easeOut' }}
        >
          <Link
            to="/products"
            className="inline-block px-7 py-3.5 bg-[#D4AF37] hover:bg-[#E5C158] text-[#0F131A] border border-[#D4AF37] text-[11px] font-semibold tracking-[0.24em] uppercase transition-all duration-300 hover:tracking-[0.28em]"
          >
            EXPLORE COLLECTION
          </Link>
        </motion.div>
      </div>

      {/* Minimal Scroll Cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 pointer-events-none"
      >
        <span className="text-[9px] tracking-[0.3em] uppercase text-white/45">Scroll</span>
        <div className="w-px h-7 bg-gradient-to-b from-[#D4AF37]/80 to-transparent" />
      </motion.div>
    </section>
  );
}
