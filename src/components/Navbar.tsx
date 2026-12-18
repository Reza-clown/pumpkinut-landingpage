import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { getWhatsAppUrl } from '../config/whatsapp';
import { WhatsAppIcon } from './BrandIcons';

const LEFT_LINKS = [
  { href: '#beranda', label: 'BERANDA' },
  { href: '#tentang', label: 'TENTANG KAMI' },
];

const RIGHT_LINKS = [
  { href: '#paket', label: 'VARIAN & PAKET' },
  { href: '#pesan-langsung', label: 'HUBUNGI KAMI' },
];

const ALL_LINKS = [
  { href: '#beranda', label: 'BERANDA' },
  { href: '#tentang', label: 'TENTANG KAMI' },
  { href: '#galeri', label: 'MOMEN SANTAI' },
  { href: '#paket', label: 'VARIAN & PAKET' },
  { href: '#pesan-langsung', label: 'HUBUNGI KAMI' },
];

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const waUrl = getWhatsAppUrl();

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  return (
    <header className="sticky top-0 z-30 w-full bg-white/95 backdrop-blur-md border-b border-orange-100">
      <nav
        aria-label="Navigasi utama PumpkinutFood"
        className="w-full max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16 py-3 flex items-center justify-between lg:grid lg:grid-cols-[1fr_auto_1fr] gap-4 lg:gap-8"
      >
        {/* Left Navigation Links (Desktop - Single Line, ordered with sections) */}
        <ul className="hidden lg:flex items-center gap-7 xl:gap-9">
          {LEFT_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="inline-flex items-center min-h-[44px] whitespace-nowrap text-sm font-extrabold tracking-wide text-[#2D1810] hover:text-[#B53E00] transition-colors"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Official PumpkinutFood Logo (Left on Mobile, Centered on Desktop) */}
        <a
          href="#beranda"
          className="inline-flex items-center lg:justify-self-center focus-visible:rounded-xl py-1 shrink-0"
          aria-label="PumpkinutFood, kembali ke beranda"
        >
          <img
            src="/images/logo-pumpkinutfood.png"
            alt="Logo PumpkinutFood"
            width={479}
            height={120}
            className="h-[36px] sm:h-[44px] lg:h-[48px] w-auto object-contain mix-blend-multiply select-none"
          />
        </a>

        {/* Right Navigation Links + WhatsApp Business Pill CTA (Desktop) */}
        <div className="hidden lg:flex items-center justify-end gap-7 xl:gap-9">
          <ul className="flex items-center gap-7 xl:gap-9">
            {RIGHT_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="inline-flex items-center min-h-[44px] whitespace-nowrap text-sm font-extrabold tracking-wide text-[#2D1810] hover:text-[#B53E00] transition-colors"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-tactile-orange inline-flex items-center gap-2 rounded-full px-5 min-h-[44px] whitespace-nowrap text-sm font-extrabold shrink-0"
          >
            <WhatsAppIcon className="w-4 h-4 shrink-0" />
            <span>Pesan via WA</span>
          </a>
        </div>

        {/* Mobile Actions: Direct WhatsApp Pill + Labeled Menu Button (>= 44px targets) */}
        <div className="flex lg:hidden items-center gap-2 shrink-0">
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Pesan via WhatsApp Business"
            className="btn-tactile-orange inline-flex items-center gap-1.5 rounded-full px-3.5 min-h-[44px] whitespace-nowrap text-xs sm:text-sm font-extrabold"
          >
            <WhatsAppIcon className="w-4 h-4 shrink-0" />
            <span>Pesan via WA</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileMenuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            className="inline-flex items-center gap-1.5 rounded-xl border-2 border-[#2D1810] bg-[#FFF9F2] px-3.5 min-h-[44px] text-xs sm:text-sm font-extrabold text-[#2D1810] hover:bg-[#FEF3C7] active:translate-y-0.5 transition-colors"
          >
            {mobileMenuOpen ? (
              <X className="w-4 h-4" strokeWidth={2.6} aria-hidden="true" />
            ) : (
              <Menu className="w-4 h-4" strokeWidth={2.6} aria-hidden="true" />
            )}
            <span>{mobileMenuOpen ? 'Tutup' : 'Menu'}</span>
          </button>
        </div>
      </nav>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-nav-drawer"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden overflow-hidden border-t border-orange-100 bg-[#FFF9F2]"
          >
            <ul className="w-full max-w-[1440px] mx-auto px-6 py-3 flex flex-col gap-1">
              {ALL_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center justify-between min-h-[46px] px-4 rounded-xl font-extrabold text-sm text-[#2D1810] hover:bg-[#FEF3C7] hover:text-[#B53E00] transition-colors"
                  >
                    <span>{link.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
