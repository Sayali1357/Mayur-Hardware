import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, MessageCircle } from 'lucide-react';
import { siteConfig, buildWhatsAppUrl } from '../config/siteConfig';
import { CATEGORIES } from '../data/products';

export default function Footer() {
  return (
    <footer className="bg-[#0B0E14] text-white border-t border-white/10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand Column */}
          <div className="space-y-4">
            <Link to="/" className="inline-flex items-center gap-3">
              <div className="w-8 h-8 border border-[#D4AF37]/70 flex items-center justify-center">
                <span className="font-serif-luxury text-lg font-semibold text-[#D4AF37] leading-none">
                  M
                </span>
              </div>
              <span className="font-serif-luxury text-lg font-semibold tracking-[0.22em] text-white uppercase">
                {siteConfig.brandName}
              </span>
            </Link>
            <p className="text-xs text-white/60 leading-relaxed max-w-xs">
              Mayur Hardware offers a collection of padlocks and security hardware products with a
              focus on quality, reliability and customer satisfaction.
            </p>
            <div className="pt-2">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 border border-[#D4AF37] text-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#0F131A] text-[11px] font-semibold tracking-[0.18em] uppercase transition-colors duration-300"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>WhatsApp Enquiry</span>
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#D4AF37] mb-5">
              Navigation
            </h3>
            <ul className="space-y-3 text-xs tracking-wide text-white/65">
              <li>
                <Link to="/" className="hover:text-[#D4AF37] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/#collections" className="hover:text-[#D4AF37] transition-colors">
                  Collections
                </Link>
              </li>
              <li>
                <Link to="/products" className="hover:text-[#D4AF37] transition-colors">
                  Complete Catalogue
                </Link>
              </li>
              <li>
                <Link to="/#about" className="hover:text-[#D4AF37] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/#contact" className="hover:text-[#D4AF37] transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#D4AF37] mb-5">
              Categories
            </h3>
            <ul className="space-y-3 text-xs tracking-wide text-white/65">
              {CATEGORIES.map((cat) => (
                <li key={cat.id}>
                  <Link
                    to={`/products?category=${encodeURIComponent(cat.slug)}`}
                    className="hover:text-[#D4AF37] transition-colors"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#D4AF37] mb-5">
              Contact
            </h3>
            <ul className="space-y-3.5 text-xs text-white/65">
              <li className="flex items-start gap-3">
                <Phone className="w-3.5 h-3.5 text-[#D4AF37] shrink-0 mt-0.5" />
                <span>{siteConfig.phonePlaceholder}</span>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-3.5 h-3.5 text-[#D4AF37] shrink-0 mt-0.5" />
                <span className="break-all">{siteConfig.emailPlaceholder}</span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-3.5 h-3.5 text-[#D4AF37] shrink-0 mt-0.5" />
                <span>{siteConfig.addressPlaceholder}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] tracking-wider text-white/45 uppercase">
          <p>
            &copy; {siteConfig.copyrightYear} {siteConfig.brandName}. All rights reserved.
          </p>
          <p>Padlock Collection (5001–5028) &amp; Security Hardware</p>
        </div>
      </div>
    </footer>
  );
}
