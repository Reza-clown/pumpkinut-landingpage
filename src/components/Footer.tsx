import {
  WA_BUSINESS_NUMBER,
  WA_CS_MESSAGE,
  WA_IS_PLACEHOLDER,
  getWhatsAppUrl,
} from '../config/whatsapp';
import { WhatsAppIcon } from './BrandIcons';

const KITCHEN_ADDRESS =
  'Jl. Giyanti No.40, Kali Gagakan, Desa Ngroto, Kec. Cepu, Kabupaten Blora, Jawa Tengah 58315';
const KITCHEN_MAPS_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  KITCHEN_ADDRESS,
)}`;

const SOCIAL_CHANNELS = [
  {
    name: 'Instagram',
    handle: '@pumpkinutfood',
    href: 'https://www.instagram.com/pumpkinutfood/',
  },
  {
    name: 'Shopee',
    handle: '@pumpkinutfood',
    href: 'https://shopee.co.id/pumpkinutfood',
  },
  {
    name: 'TikTok',
    handle: '@officialpumpkinutfood',
    href: 'https://www.tiktok.com/@officialpumpkinutfood?lang=id-ID',
  },
  {
    name: 'Facebook',
    handle: '@pumpkinutfood',
    href: 'https://www.facebook.com/share/1EBg93EwGP/',
  },
];

export function Footer() {
  const waHref = getWhatsAppUrl();
  const waCsHref = getWhatsAppUrl(WA_CS_MESSAGE);

  return (
    <footer className="w-full bg-[#2D1810] text-[#FFFDF9] border-t-4 border-[#FF6B1A]">
      <div className="w-full max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16 pt-12 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-[#FFFDF9]/15">
          {/* Official PumpkinutFood Logo inside crisp white rounded badge + Brand Origin */}
          <div className="md:col-span-6 space-y-4">
            <a
              href="#beranda"
              aria-label="PumpkinutFood, kembali ke beranda"
              className="inline-flex items-center rounded-2xl bg-white px-4 py-2.5 shadow-[0_4px_0_#FF6B1A] focus-visible:rounded-2xl"
            >
              <img
                src="/images/logo-pumpkinutfood.png"
                alt="Logo PumpkinutFood"
                width={479}
                height={120}
                className="h-[34px] sm:h-[40px] w-auto object-contain select-none"
              />
            </a>

            <p className="text-sm sm:text-base text-[#FFF9F2]/85 max-w-md leading-relaxed">
              Egg Roll Waluh Khas Cepu, menggunakan butter asli dan bersertifikat Halal Indonesia. Renyah, harum, dan cocok sebagai teman santai bersama keluarga.
            </p>

            <div className="pt-1 space-y-1.5 text-sm text-[#FEF3C7]">
              <p>
                <span className="font-bold text-[#F4A236]">Lokasi dapur:</span>{' '}
                <a
                  href={KITCHEN_MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cursor-pointer hover:underline underline-offset-4 decoration-[#FEF3C7]/75 transition-colors"
                >
                  {KITCHEN_ADDRESS}
                </a>
              </p>
              <p>
                <span className="font-bold text-[#F4A236]">Jam layanan:</span> Senin - Sabtu, 09.00 – 20.00 WIB
              </p>
            </div>
          </div>

          {/* Navigation Links (aligned with new storytelling order) */}
          <div className="md:col-span-3">
            <h2 className="font-display font-bold text-lg text-[#F4A236] mb-3.5">
              Navigasi
            </h2>
            <ul className="space-y-1.5 text-sm sm:text-base">
              <li>
                <a
                  href="#beranda"
                  className="inline-flex items-center min-h-[44px] sm:min-h-[38px] text-[#FFF9F2] hover:text-[#F4A236] transition-colors"
                >
                  Beranda
                </a>
              </li>
              <li>
                <a
                  href="#tentang"
                  className="inline-flex items-center min-h-[44px] sm:min-h-[38px] text-[#FFF9F2] hover:text-[#F4A236] transition-colors"
                >
                  Tentang Kami
                </a>
              </li>
              <li>
                <a
                  href="#galeri"
                  className="inline-flex items-center min-h-[44px] sm:min-h-[38px] text-[#FFF9F2] hover:text-[#F4A236] transition-colors"
                >
                  Teman Santai
                </a>
              </li>
              <li>
                <a
                  href="#paket"
                  className="inline-flex items-center min-h-[44px] sm:min-h-[38px] text-[#FFF9F2] hover:text-[#F4A236] transition-colors"
                >
                  Varian &amp; Paket
                </a>
              </li>
              <li>
                <a
                  href={waCsHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center min-h-[44px] sm:min-h-[38px] cursor-pointer text-[#FFF9F2] hover:text-[#F4A236] transition-colors"
                >
                  Hubungi Kami
                </a>
              </li>
            </ul>
          </div>

          {/* Ordering & Channels */}
          <div className="md:col-span-3 space-y-3.5">
            <h2 className="font-display font-bold text-lg text-[#F4A236]">
              Kanal Pemesanan
            </h2>

            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-tactile-wa inline-flex items-center gap-2 rounded-xl px-4 min-h-[46px] text-sm font-extrabold"
            >
              <WhatsAppIcon className="w-4 h-4 shrink-0" />
              <span>Chat WhatsApp Business</span>
            </a>
            {WA_IS_PLACEHOLDER && (
              <p className="text-xs text-[#FFF9F2]/75">
                Placeholder: {WA_BUSINESS_NUMBER}
              </p>
            )}

            <div className="pt-1">
              <p className="text-xs font-bold uppercase tracking-wide text-[#FFF9F2]/75 mb-2.5">
                Media Sosial &amp; Marketplace
              </p>
              <ul className="flex flex-wrap gap-2">
                {SOCIAL_CHANNELS.map((channel) => (
                  <li key={channel.name}>
                    <a
                      href={channel.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Buka ${channel.name} PumpkinutFood`}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[#FFFDF9]/25 bg-[#FFFDF9]/8 px-2.5 py-1.5 text-xs font-semibold text-[#FFF9F2]/85 hover:border-[#F4A236] hover:text-[#F4A236] transition-colors"
                    >
                      <span>{channel.name}</span>
                      <span className="text-[11px] text-[#F4A236]">{channel.handle}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs sm:text-sm text-[#FFF9F2]/75">
          <p>© {new Date().getFullYear()} PumpkinutFood Cepu. Hak cipta dilindungi.</p>
          <p>Egg Roll Waluh Khas Cepu, Teman Santai Bersama Keluarga.</p>
        </div>
      </div>
    </footer>
  );
}
