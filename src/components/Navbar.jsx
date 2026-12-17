import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Search, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { siteConfig } from '../config/siteConfig';

const NAV_LINKS = [
  { label: 'HOME', to: '/' },
  { label: 'COLLECTIONS', to: '/#collections' },
  { label: 'PRODUCTS', to: '/products' },
  { label: 'ABOUT', to: '/#about' },
  { label: 'CONTACT', to: '/#contact' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [scrolled, setScrolled] = useState(false);

  const location = useLocation();
  const navigate = useNavigate();
  const isHome = location.pathname === '/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [location.pathname]);

  useEffect(() => {
    setMobileOpen(false);
    setSearchOpen(false);
  }, [location.pathname, location.search]);

  const handleNavClick = (e, to) => {
    if (to === '/' && isHome) {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      setMobileOpen(false);
      return;
    }

    if (to.startsWith('/#')) {
      const targetId = to.slice(2);
      if (isHome) {
        e.preventDefault();
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
        setMobileOpen(false);
      }
    }
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const trimmed = searchQuery.trim();
    if (trimmed) {
      navigate(`/products?q=${encodeURIComponent(trimmed)}`);
    } else {
      navigate('/products');
    }
    setSearchOpen(false);
  };

  const isActive = (to) => {
    if (to === '/') return isHome && !location.hash;
    if (to === '/products') return location.pathname.startsWith('/products');
    return location.pathname + location.hash === to;
  };

  const headerPositionClass = isHome ? 'fixed top-0 inset-x-0' : 'sticky top-0';
  const headerBgClass =
    isHome && !scrolled && !mobileOpen && !searchOpen
      ? 'bg-transparent border-b border-white/10'
      : 'bg-[#0F131A]/92 backdrop-blur-md border-b border-white/10 shadow-lg';

  return (
    <header
      className={`${headerPositionClass} z-50 transition-all duration-500 ${headerBgClass}`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex items-center justify-between h-20">
          {/* Brand Wordmark */}
          <Link
            to="/"
            onClick={(e) => handleNavClick(e, '/')}
            className="flex items-center gap-3.5 group focus:outline-none"
            aria-label="Mayur Hardware Home"
          >
            <div className="w-8 h-8 border border-[#D4AF37]/70 flex items-center justify-center transition-colors duration-300 group-hover:border-[#D4AF37]">
              <span className="font-serif-luxury text-lg font-semibold text-[#D4AF37] leading-none">
                M
              </span>
            </div>
            <div className="leading-none">
              <span className="block font-serif-luxury text-lg sm:text-xl font-semibold tracking-[0.22em] text-white uppercase">
                {siteConfig.brandName}
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-9">
            <nav className="flex items-center gap-8" aria-label="Main Navigation">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.label}
                  to={link.to}
                  onClick={(e) => handleNavClick(e, link.to)}
                  className={`text-[11px] font-medium tracking-[0.22em] uppercase transition-colors duration-300 relative py-1 ${
                    isActive(link.to)
                      ? 'text-[#D4AF37]'
                      : 'text-white/80 hover:text-[#D4AF37]'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            <button
              type="button"
              onClick={() => setSearchOpen((prev) => !prev)}
              className="p-2 text-white/75 hover:text-[#D4AF37] transition-colors cursor-pointer"
              aria-label="Search products"
              aria-expanded={searchOpen}
            >
              <Search className="w-4 h-4 stroke-[1.75]" />
            </button>
          </div>

          {/* Mobile Controls */}
          <div className="flex lg:hidden items-center gap-3">
            <button
              type="button"
              onClick={() => setSearchOpen((prev) => !prev)}
              className="p-2 text-white/85 hover:text-[#D4AF37] transition-colors"
              aria-label="Toggle search"
            >
              <Search className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="p-2 text-white/85 hover:text-[#D4AF37] transition-colors"
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Minimal Search Bar */}
        <AnimatePresence>
          {searchOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="overflow-hidden border-t border-white/10"
            >
              <form onSubmit={handleSearchSubmit} className="py-3.5 flex items-center gap-3">
                <div className="relative flex-1">
                  <Search className="w-4 h-4 text-white/45 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search by product name or code (e.g. 5001, Shutter Lock, Dimple)..."
                    autoFocus
                    className="w-full pl-10 pr-4 py-2.5 bg-white/5 text-white placeholder:text-white/40 border border-white/15 focus:border-[#D4AF37] focus:outline-none text-xs tracking-wide"
                  />
                </div>
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-[#D4AF37] hover:bg-[#E5C158] text-[#0F131A] font-semibold text-[11px] tracking-[0.18em] uppercase transition-colors cursor-pointer"
                >
                  Search
                </button>
              </form>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden bg-[#0F131A]/98 border-t border-white/10 overflow-hidden"
          >
            <nav className="px-6 py-6 space-y-2" aria-label="Mobile Navigation">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.label}
                  to={link.to}
                  onClick={(e) => handleNavClick(e, link.to)}
                  className={`block py-2.5 text-xs tracking-[0.22em] uppercase transition-colors ${
                    isActive(link.to)
                      ? 'text-[#D4AF37]'
                      : 'text-white/80 hover:text-[#D4AF37]'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
