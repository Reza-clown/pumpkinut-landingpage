import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { GALLERY_MOMENTS } from '../data/products';
import { ProductImage } from './ProductImage';

export function Gallery() {
  const [activeId, setActiveId] = useState(GALLERY_MOMENTS[0].id);
  const prefersReducedMotion = useReducedMotion();

  const activeMoment =
    GALLERY_MOMENTS.find((m) => m.id === activeId) ?? GALLERY_MOMENTS[0];

  return (
    <section
      id="galeri"
      aria-labelledby="galeri-heading"
      className="w-full py-16 sm:py-20 lg:py-24 bg-[#FFFDF9] border-b border-orange-100"
    >
      <div className="w-full max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 lg:mb-12">
          <div>
            <h2
              id="galeri-heading"
              className="font-display font-bold text-[clamp(1.85rem,3.8vw,3rem)] leading-[1.1] text-[#2D1810]"
            >
              TEMAN SANTAI{' '}
              <span className="text-[#B53E00]">BERSAMA KELUARGA</span>
            </h2>
            <p className="mt-2.5 text-base sm:text-lg text-[#5E3E31] max-w-2xl">
              Pilih momen penyajian di bawah untuk melihat foto asli Egg Roll Waluh PumpkinutFood dan ide hidangannya.
            </p>
          </div>
          <p className="font-hand font-bold text-2xl sm:text-3xl text-[#B53E00] shrink-0">
            Foto asli produk kami
          </p>
        </div>

        {/* Interactive Magazine Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Featured Photo Stage */}
          <div className="lg:col-span-7 flex flex-col">
            <div className="relative flex-1 rounded-3xl border-[3px] border-[#2D1810] bg-[#FFFDF9] overflow-hidden shadow-[6px_8px_0_#2D1810]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeMoment.id}
                  initial={prefersReducedMotion ? false : { opacity: 0, scale: 1.02 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={prefersReducedMotion ? undefined : { opacity: 0 }}
                  transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                  className="w-full aspect-[4/3] sm:aspect-[16/10]"
                >
                  <ProductImage
                    src={activeMoment.image}
                    alt={activeMoment.alt}
                    width={activeMoment.imageWidth}
                    height={activeMoment.imageHeight}
                    fallbackLabel={activeMoment.title}
                  />
                </motion.div>
              </AnimatePresence>

              <div className="bg-[#FFFDF9] border-t-2 border-[#2D1810] p-5 sm:p-6">
                <span className="inline-block rounded-md bg-[#FEF3C7] border border-[#2D1810] px-3 py-0.5 text-xs font-extrabold text-[#2D1810]">
                  {activeMoment.pairingTag}
                </span>
                <h3 className="mt-2.5 font-display font-bold text-xl sm:text-2xl text-[#2D1810]">
                  {activeMoment.title}
                </h3>
                <p className="mt-1.5 text-sm sm:text-base text-[#5E3E31] leading-relaxed">
                  {activeMoment.caption}
                </p>
              </div>
            </div>
          </div>

          {/* Interactive Moment Selector Cards */}
          <div
            role="group"
            aria-label="Pilihan momen menikmati Egg Roll Waluh"
            className="lg:col-span-5 flex flex-col justify-between gap-4"
          >
            {GALLERY_MOMENTS.map((moment) => {
              const isSelected = moment.id === activeMoment.id;
              return (
                <button
                  key={moment.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setActiveId(moment.id)}
                  className={`w-full text-left rounded-2xl border-2 p-4 sm:p-5 flex items-center gap-4 transition-all min-h-[104px] ${
                    isSelected
                      ? 'bg-[#FEF3C7] border-[#2D1810] shadow-[4px_5px_0_#FF6B1A]'
                      : 'bg-[#FFF9F2] border-[#E65100]/25 hover:border-[#2D1810] hover:bg-white'
                  }`}
                >
                  <div className="shrink-0 w-22 h-22 sm:w-24 sm:h-24 rounded-xl overflow-hidden border-2 border-[#2D1810]/15 bg-[#FFF9F2]">
                    <ProductImage
                      src={moment.image}
                      alt=""
                      width={moment.imageWidth}
                      height={moment.imageHeight}
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-extrabold uppercase tracking-wide text-[#B53E00]">
                      {moment.pairingTag}
                    </p>
                    <p className="mt-1 font-display font-bold text-lg text-[#2D1810]">
                      {moment.title}
                    </p>
                    <p className="mt-1 text-xs sm:text-sm text-[#5E3E31] line-clamp-2">
                      {moment.caption}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
