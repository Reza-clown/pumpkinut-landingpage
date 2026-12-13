import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { getWhatsAppUrl } from '../config/whatsapp';
import { PRODUCTS, formatRupiah, type Product } from '../data/products';
import { WhatsAppIcon } from './BrandIcons';
import { ProductImage } from './ProductImage';

function PeeledSticker({
  label,
  isHovered,
}: {
  label: Product['badge'];
  isHovered: boolean;
}) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      aria-label={`Label ${label}`}
      animate={
        isHovered && !prefersReducedMotion
          ? { rotate: [0, -8, 6, -2, 0] }
          : { rotate: 0 }
      }
      transition={{ duration: 0.48, ease: 'easeInOut' }}
      className="pointer-events-none absolute -top-3.5 -right-3 z-20 w-[76px] h-[76px] sm:w-[84px] sm:h-[84px] select-none"
    >
      <svg
        viewBox="0 0 84 84"
        fill="none"
        className="w-full h-full drop-shadow-[0_3px_0_rgba(45,24,16,0.2)]"
        aria-hidden="true"
      >
        <path
          d="M42 4C21.01 4 4 21.01 4 42C4 62.99 21.01 80 42 80C62.99 80 80 62.99 80 42C80 39.2 79.7 36.4 79.1 33.8L50.2 4.9C47.6 4.3 44.8 4 42 4Z"
          fill="#FFFDF9"
          stroke="#E65100"
          strokeWidth="2.5"
        />
        <path
          d="M50.2 4.9L79.1 33.8C69.5 34.4 58.6 31.4 53.5 26.3C48.4 21.2 47.4 13.2 50.2 4.9Z"
          fill="#FF6B1A"
          stroke="#E65100"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
      </svg>
      <span
        className={`absolute inset-0 flex items-center justify-center pt-2 pr-1.5 font-display font-bold tracking-tight text-[#B53E00] ${
          label === 'TOP' ? 'text-base sm:text-lg' : 'text-xs'
        }`}
      >
        {label}
      </span>
    </motion.div>
  );
}

function ProductCard({
  product,
  index,
}: {
  product: Product;
  index: number;
}) {
  const [hovered, setHovered] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.article
      initial={prefersReducedMotion ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.55,
        delay: index * 0.11,
        ease: [0.22, 1, 0.36, 1],
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="group relative flex flex-col rounded-3xl bg-[#FFFDF9] border-2 border-[#E65100]/30 p-5 sm:p-6 transition-all hover:border-[#E65100] hover:shadow-[0_12px_28px_rgba(45,24,16,0.08)]"
    >
      {/* Generous Consistent Product Photo Frame + Peeled Sticker */}
      <div className="relative mb-5">
        <PeeledSticker label={product.badge} isHovered={hovered} />

        <div className="relative aspect-[4/4.5] w-full overflow-hidden rounded-2xl border-2 border-[#2D1810]/12 bg-[#FFF9F2]">
          <div className="w-full h-full transition-transform duration-300 ease-out group-hover:scale-[1.04] group-hover:-rotate-[0.8deg]">
            <ProductImage
              src={product.image}
              alt={product.alt}
              width={product.imageWidth}
              height={product.imageHeight}
              fallbackLabel={product.name}
            />
          </div>

          {product.savingsLabel && (
            <span className="absolute bottom-3 left-3 rounded-lg bg-[#2D1810] text-[#F4A236] px-3 py-1 text-xs font-extrabold tracking-wide">
              {product.savingsLabel}
            </span>
          )}
        </div>
      </div>

      {/* Product Info */}
      <div className="flex-1 flex flex-col">
        <h3 className="font-display font-bold text-xl lg:text-2xl text-[#2D1810] leading-snug">
          {product.name}
        </h3>
        <p className="mt-1 text-sm font-semibold text-[#5E3E31]">{product.subtitle}</p>
        <p className="mt-3 text-sm sm:text-[15px] text-[#5E3E31] leading-relaxed">
          {product.description}
        </p>

        {/* Clean Price & Weight Row (Circular '+' Cart Button Removed) */}
        <div className="mt-6 pt-4 border-t-2 border-dashed border-[#E65100]/25 flex items-end justify-between gap-3">
          <div>
            {product.originalPrice && (
              <p className="text-xs font-semibold text-[#5E3E31] line-through">
                {formatRupiah(product.originalPrice)}
              </p>
            )}
            <p className="font-display font-bold text-2xl lg:text-[28px] text-[#B53E00] leading-tight">
              {formatRupiah(product.price)}
            </p>
          </div>

          <span className="inline-flex items-center rounded-lg bg-[#FFF9F2] border border-[#E65100]/30 px-2.5 py-1 text-xs font-extrabold text-[#5E3E31]">
            {product.weightInfo}
          </span>
        </div>

        {/* Direct WhatsApp Business Pill CTA */}
        <a
          href={getWhatsAppUrl(product.whatsappMessage)}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-tactile-orange mt-4 w-full inline-flex items-center justify-center gap-2 rounded-full min-h-[50px] px-5 font-display font-bold text-sm sm:text-base tracking-wide uppercase"
        >
          <WhatsAppIcon className="w-4 h-4 shrink-0" />
          <span>BELI SEKARANG</span>
        </a>
      </div>
    </motion.article>
  );
}

export function ProductShowcase() {
  const [showCompare, setShowCompare] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="paket"
      aria-labelledby="paket-heading"
      className="w-full py-16 sm:py-20 lg:py-24 bg-[#FFF9F2] border-b border-orange-100"
    >
      <div className="w-full max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16">
        {/* Heading + Handwritten Promo Callout with Self-Drawing Curved SVG Arrow */}
        <div className="relative mb-12 lg:mb-16">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="text-center"
          >
            <h2
              id="paket-heading"
              className="font-display font-bold uppercase tracking-tight retro-section-outline text-[clamp(2.25rem,4.6vw,3.6rem)] leading-none"
            >
              PILIHAN FAVORIT
            </h2>
            <p className="font-hand font-bold text-2xl sm:text-3xl text-[#B53E00] mt-1.5">
              oleh pelanggan kami
            </p>
          </motion.div>

          {/* Handwritten Promo Note + Self-Drawing Curved Arrow toward 3rd card */}
          <div className="mt-5 md:mt-0 md:absolute md:right-2 lg:right-8 md:-top-1 flex flex-col items-center md:items-end">
            <p className="font-hand font-bold text-xl sm:text-2xl lg:text-[26px] text-[#2D1810] leading-tight text-center md:text-right max-w-[260px] -rotate-2">
              Beli 3 Box lebih hemat &amp; cocok untuk oleh-oleh!
            </p>
            <svg
              viewBox="0 0 92 70"
              fill="none"
              aria-hidden="true"
              className="hidden md:block w-[86px] h-[64px] mr-12 -mt-1 text-[#2D1810]"
            >
              <motion.path
                d="M72 6C50 10 26 17 31 32C35 44 17 44 21 62"
                stroke="currentColor"
                strokeWidth="2.8"
                strokeLinecap="round"
                initial={prefersReducedMotion ? { pathLength: 1 } : { pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true, amount: 0.6 }}
                transition={{ duration: 0.9, ease: 'easeOut', delay: 0.2 }}
              />
              <motion.path
                d="M13 54L21 63L30 55"
                stroke="currentColor"
                strokeWidth="2.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true, amount: 0.6 }}
                transition={{ duration: 0.25, delay: 0.95 }}
              />
            </svg>
          </div>
        </div>

        {/* Spacious Full-Width 3-Column Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
          {PRODUCTS.map((product, index) => (
            <ProductCard
              key={product.id}
              product={product}
              index={index}
            />
          ))}
        </div>

        {/* Bottom Functional Comparison Toggle */}
        <div className="mt-12 lg:mt-14 flex flex-col items-center">
          <button
            type="button"
            onClick={() => setShowCompare((prev) => !prev)}
            aria-expanded={showCompare}
            aria-controls="paket-comparison-panel"
            className="group inline-flex items-center gap-3 min-h-[44px] px-4 py-2 rounded-xl font-extrabold text-sm tracking-wide uppercase text-[#2D1810] hover:text-[#B53E00] transition-colors"
          >
            <span>
              {showCompare
                ? 'Tutup perbandingan paket'
                : 'Lihat perbandingan semua paket'}
            </span>
            <span aria-hidden="true" className="hidden sm:inline-flex items-center">
              <span className="block w-16 h-[2.5px] bg-current rounded-full transition-all group-hover:w-20" />
            </span>
            <ChevronDown
              className={`w-4 h-4 transition-transform duration-200 ${
                showCompare ? 'rotate-180' : ''
              }`}
              strokeWidth={2.8}
              aria-hidden="true"
            />
          </button>

          <AnimatePresence>
            {showCompare && (
              <motion.div
                id="paket-comparison-panel"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="w-full max-w-4xl overflow-hidden"
              >
                <div className="mt-4 rounded-2xl border-2 border-[#2D1810] bg-[#FFFDF9] p-5 sm:p-7">
                  <h3 className="font-display font-bold text-lg sm:text-xl text-[#2D1810] mb-4">
                    Ringkasan Isi &amp; Nilai Hemat per Paket
                  </h3>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse min-w-[500px]">
                      <thead>
                        <tr className="border-b-2 border-[#2D1810]/20 text-xs uppercase tracking-wide text-[#5E3E31]">
                          <th className="py-2.5 pr-4 font-extrabold">Paket</th>
                          <th className="py-2.5 px-3 font-extrabold">Total Isi</th>
                          <th className="py-2.5 px-3 font-extrabold">Bonus Kemasan</th>
                          <th className="py-2.5 px-3 font-extrabold">Harga / Box</th>
                          <th className="py-2.5 pl-3 font-extrabold text-right">Total</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#2D1810]/10 text-sm">
                        <tr>
                          <td className="py-3.5 pr-4 font-bold text-[#2D1810]">
                            1 Box Original
                          </td>
                          <td className="py-3.5 px-3 text-[#5E3E31]">15 pcs (200gr)</td>
                          <td className="py-3.5 px-3 text-[#5E3E31]">Box segel rapi</td>
                          <td className="py-3.5 px-3 text-[#5E3E31]">Rp 35.000</td>
                          <td className="py-3.5 pl-3 text-right font-extrabold text-[#B53E00]">
                            Rp 35.000
                          </td>
                        </tr>
                        <tr>
                          <td className="py-3.5 pr-4 font-bold text-[#2D1810]">
                            Paket Santai (2 Box)
                          </td>
                          <td className="py-3.5 px-3 text-[#5E3E31]">30 pcs (400gr)</td>
                          <td className="py-3.5 px-3 text-[#5E3E31]">Gratis kartu ucapan</td>
                          <td className="py-3.5 px-3 text-[#5E3E31]">Rp 33.000</td>
                          <td className="py-3.5 pl-3 text-right font-extrabold text-[#B53E00]">
                            Rp 66.000
                          </td>
                        </tr>
                        <tr className="bg-[#FEF3C7]/60">
                          <td className="py-3.5 pr-4 font-bold text-[#2D1810]">
                            Paket Oleh-Oleh (3 Box)
                          </td>
                          <td className="py-3.5 px-3 text-[#5E3E31]">45 pcs (600gr)</td>
                          <td className="py-3.5 px-3 font-semibold text-[#065F46]">
                            Bonus tote bag eksklusif
                          </td>
                          <td className="py-3.5 px-3 font-semibold text-[#2D1810]">
                            Rp 31.667
                          </td>
                          <td className="py-3.5 pl-3 text-right font-extrabold text-[#B53E00]">
                            Rp 95.000
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
