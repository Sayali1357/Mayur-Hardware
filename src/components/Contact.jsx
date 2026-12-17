import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, MessageCircle } from 'lucide-react';
import { siteConfig, buildWhatsAppUrl } from '../config/siteConfig';

export default function Contact() {
  return (
    <section id="contact" className="bg-[#161E2B] text-white py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Editorial Contact Header & CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 space-y-6"
          >
            <p className="text-[11px] font-semibold tracking-[0.28em] uppercase text-[#D4AF37]">
              Contact
            </p>
            <h2 className="font-serif-luxury text-3xl sm:text-5xl font-normal text-white leading-[1.12]">
              Connect with {siteConfig.shortName}
            </h2>
            <div className="w-12 h-px bg-[#D4AF37]" />
            <p className="text-sm sm:text-base text-white/70 leading-relaxed font-light">
              Reach out directly for product enquiries, size availability, and box packing
              details.
            </p>
            <div className="pt-2">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 px-7 py-3.5 bg-[#D4AF37] hover:bg-[#E5C158] text-[#0F131A] text-[11px] font-semibold tracking-[0.22em] uppercase transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Send Enquiry</span>
              </a>
            </div>
          </motion.div>

          {/* Right Minimal Details & Map Placeholder */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6"
          >
            <div className="p-6 border border-white/10 bg-white/[0.02] space-y-5">
              <div>
                <p className="text-[10px] tracking-[0.22em] uppercase text-[#D4AF37] mb-1">
                  Business Name
                </p>
                <p className="font-serif-luxury text-xl text-white">{siteConfig.brandName}</p>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                <div>
                  <p className="text-[10px] tracking-[0.18em] uppercase text-white/45">Phone</p>
                  <p className="text-xs text-white/80 mt-0.5">{siteConfig.phonePlaceholder}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                <div>
                  <p className="text-[10px] tracking-[0.18em] uppercase text-white/45">Email</p>
                  <p className="text-xs text-white/80 mt-0.5 break-all">
                    {siteConfig.emailPlaceholder}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                <div>
                  <p className="text-[10px] tracking-[0.18em] uppercase text-white/45">Address</p>
                  <p className="text-xs text-white/80 mt-0.5">{siteConfig.addressPlaceholder}</p>
                </div>
              </div>
            </div>

            <div className="p-6 border border-dashed border-white/20 bg-white/[0.02] flex flex-col items-center justify-center text-center min-h-[220px]">
              <MapPin className="w-6 h-6 text-[#D4AF37] mb-3" />
              <p className="text-xs font-semibold tracking-[0.18em] uppercase text-white">
                Location Map Placeholder
              </p>
              <p className="text-xs text-white/50 mt-2 max-w-xs leading-relaxed">
                {siteConfig.mapsPlaceholderNote}
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
