import { useRef } from 'react';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { ButterIcon, HalalShieldIcon } from './BrandIcons';
import { ProductImage } from './ProductImage';

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const parallaxPrimaryY = useTransform(scrollYProgress, [0, 1], [0, -32]);
  const parallaxSecondaryY = useTransform(scrollYProgress, [0, 1], [0, 26]);

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const tiltX = useSpring(useTransform(pointerY, [-0.5, 0.5], [4.5, -4.5]), {
    stiffness: 180,
    damping: 22,
  });
  const tiltY = useSpring(useTransform(pointerX, [-0.5, 0.5], [-5.5, 5.5]), {
    stiffness: 180,
    damping: 22,
  });

  const handleMouseMove = (event: React.MouseEvent<HTMLElement>) => {
    if (prefersReducedMotion) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const normX = (event.clientX - rect.left) / rect.width - 0.5;
    const normY = (event.clientY - rect.top) / rect.height - 0.5;
    pointerX.set(normX);
    pointerY.set(normY);
  };

  const handleMouseLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  return (
    <section
      id="beranda"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      aria-label="Banner utama Egg Roll Waluh Khas Cepu"
      className="hero-rack-bg relative w-full min-h-[85vh] flex flex-col justify-center overflow-x-hidden overflow-y-clip py-10 lg:py-12"
    >
      {/* Subtle diagonal baking-rack lattice across full viewport */}
      <div
        aria-hidden="true"
        className="hero-rack-lattice pointer-events-none absolute -inset-12 opacity-90"
      />

      {/* Warm oversized circular baking-rack accent rim */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 -top-32 w-[540px] h-[540px] lg:w-[820px] lg:h-[820px] rounded-full border-[16px] border-[#C74400]/30"
      />

      <div className="relative z-10 w-full max-w-[1440px] mx-auto px-6 lg:px-12 flex flex-col items-center">
        {/* Top Packaging Seal (scaled to match large hero cards) */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="mb-6 lg:mb-8 inline-flex flex-wrap items-center justify-center gap-2.5 sm:gap-3.5 rounded-full bg-[#FEF3C7] border-[2.5px] border-[#2D1810] px-5 sm:px-6 py-2.5 shadow-[0_4px_0_#2D1810]"
        >
          <span className="inline-flex items-center gap-2 text-xs sm:text-sm lg:text-base font-extrabold text-[#2D1810]">
            <ButterIcon className="w-5 h-5 shrink-0" />
            Menggunakan Butter Asli
          </span>
          <span aria-hidden="true" className="text-[#2D1810]/40 font-black">
            •
          </span>
          <span className="inline-flex items-center gap-2 text-xs sm:text-sm lg:text-base font-extrabold text-[#065F46]">
            <HalalShieldIcon className="w-5 h-5 shrink-0" />
            Halal Indonesia
          </span>
        </motion.div>

        {/* Full-Width 3-Part Editorial Grid: Headline Kiri - 2 Kartu Foto Besar - Headline Kanan */}
        <div className="w-full grid grid-cols-1 lg:grid-cols-[1fr_auto_1fr] items-center gap-6 lg:gap-8 xl:gap-10 2xl:gap-12">
          {/* Left Headline (Single Semantic H1 with full text for assistive tech) */}
          <motion.h1
            initial={prefersReducedMotion ? false : { opacity: 0, x: -28 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{
              type: 'spring',
              stiffness: 115,
              damping: 18,
              delay: 0.08,
            }}
            className="text-center lg:text-left font-display font-extrabold uppercase tracking-tight leading-[1.08] retro-hero-text text-4xl md:text-5xl xl:text-[54px] 2xl:text-6xl order-1"
          >
            RENYAH
            <br />
            WALUH
            <br className="hidden lg:inline" />
            {' '}ASLI
            <span className="sr-only">, lumer di setiap gigitan.</span>
          </motion.h1>

          {/* Center Dramatic Large Dual Product Showcase */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{
              type: 'spring',
              stiffness: 110,
              damping: 18,
              delay: 0.14,
            }}
            style={
              prefersReducedMotion
                ? undefined
                : {
                    rotateX: tiltX,
                    rotateY: tiltY,
                    transformPerspective: 1100,
                  }
            }
            className="order-3 lg:order-2 relative flex items-center justify-center py-2 sm:py-3"
          >
            <div className="relative flex items-center justify-center gap-3 sm:gap-5 lg:gap-5 xl:gap-6">
              {/* Left Hero Card: Box + Egg Roll cropped & zoomed toward product */}
              <motion.div
                style={prefersReducedMotion ? undefined : { y: parallaxPrimaryY }}
                className="relative z-20"
              >
                <motion.div
                  animate={
                    prefersReducedMotion
                      ? undefined
                      : { y: [-6, 6, -6] }
                  }
                  transition={{
                    duration: 5.2,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                  className="-rotate-[3deg] w-[46vw] max-w-[260px] sm:w-[290px] sm:max-w-none lg:w-[320px] xl:w-[365px] 2xl:w-[400px] aspect-[4/5] lg:h-[415px] xl:h-[465px] 2xl:h-[495px] rounded-[22px] border-[3.5px] border-[#2D1810] bg-[#FFFDF9] p-2 sm:p-2.5 shadow-[8px_14px_0_rgba(45,24,16,0.32)] transition-transform duration-300 hover:-rotate-[1deg] hover:scale-[1.03]"
                >
                  <div className="w-full h-full rounded-[14px] overflow-hidden">
                    <ProductImage
                      src="/images/hero-box-eggroll.jpg"
                      alt="Kemasan PumpkinutFood Egg Roll Waluh Khas Cepu bersama tumpukan egg roll renyah dan teh hangat"
                      width={682}
                      height={1024}
                      priority
                      className="object-bottom scale-115 origin-bottom"
                    />
                  </div>
                </motion.div>
              </motion.div>

              {/* Right Hero Card: Golden Egg Roll Close-Up */}
              <motion.div
                style={prefersReducedMotion ? undefined : { y: parallaxSecondaryY }}
                className="relative z-10 translate-y-3 sm:translate-y-4"
              >
                <motion.div
                  animate={
                    prefersReducedMotion
                      ? undefined
                      : { y: [6, -6, 6] }
                  }
                  transition={{
                    duration: 5.6,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                  className="rotate-[3deg] w-[44vw] max-w-[250px] sm:w-[280px] sm:max-w-none lg:w-[310px] xl:w-[355px] 2xl:w-[390px] aspect-[4/5] lg:h-[405px] xl:h-[455px] 2xl:h-[485px] rounded-[22px] border-[3.5px] border-[#2D1810] bg-[#FFFDF9] p-2 sm:p-2.5 shadow-[8px_14px_0_rgba(45,24,16,0.32)] transition-transform duration-300 hover:rotate-[1deg] hover:scale-[1.03]"
                >
                  <div className="w-full h-full rounded-[14px] overflow-hidden">
                    <ProductImage
                      src="/images/eggroll-closeup-wood.jpg"
                      alt="Tampilan dekat gulungan Egg Roll Waluh kuning keemasan di talenan kayu"
                      width={682}
                      height={1024}
                      priority
                      className="object-center scale-105"
                    />
                  </div>
                </motion.div>
              </motion.div>

              {/* Scaled-Up Authentic Net Weight Stamp */}
              <div className="absolute -bottom-3 sm:-bottom-4 right-1 sm:right-3 lg:right-4 z-30 -rotate-3 rounded-2xl bg-[#2D1810] text-[#FFFDF9] border-[2.5px] border-[#FEF3C7] px-4 sm:px-5 py-2.5 sm:py-3 shadow-[0_6px_0_rgba(45,24,16,0.38)]">
                <p className="font-display font-bold text-base sm:text-lg lg:text-xl leading-none text-[#F4A236]">
                  15 PCS / BOX
                </p>
                <p className="text-xs sm:text-sm font-semibold text-[#FFFDF9] mt-1">
                  Berat bersih 200gr
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Headline */}
          <motion.p
            aria-hidden="true"
            initial={prefersReducedMotion ? false : { opacity: 0, x: 28 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{
              type: 'spring',
              stiffness: 115,
              damping: 18,
              delay: 0.12,
            }}
            className="text-center lg:text-right font-display font-extrabold uppercase tracking-tight leading-[1.08] retro-hero-text text-4xl md:text-5xl xl:text-[54px] 2xl:text-6xl order-2 lg:order-3"
          >
            LUMER DI
            <br />
            SETIAP
            <br />
            GIGITAN.
          </motion.p>
        </div>

        {/* Bottom Description Box & Prominent Pill CTA */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.26, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8 lg:mt-10 flex flex-col items-center gap-4 text-center"
        >
          <p className="max-w-xl rounded-2xl bg-[#FFFDF9]/95 border-[2.5px] border-[#2D1810] px-6 py-3.5 text-base lg:text-lg font-bold text-[#2D1810] shadow-[0_4px_0_rgba(45,24,16,0.2)]">
            Egg Roll Waluh Khas Cepu, teman santai bersama keluarga dari labu kuning pilihan.
          </p>

          <a
            href="#paket"
            className="btn-tactile-dark inline-flex items-center justify-center rounded-full px-9 sm:px-11 py-4 min-h-[56px] font-display font-bold text-base lg:text-lg tracking-wide uppercase"
          >
            MULAI BELANJA!
          </a>
        </motion.div>
      </div>
    </section>
  );
}
