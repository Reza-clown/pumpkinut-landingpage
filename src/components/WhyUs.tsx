import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import {
  ButterIcon,
  EggRollIcon,
  HalalShieldIcon,
  PumpkinMark,
} from './BrandIcons';
import { ProductImage } from './ProductImage';

const SUPPORTING_POINTS = [
  {
    number: '01',
    title: 'Menggunakan butter asli',
    description:
      'Aroma harum mentega langsung tercium begitu dus dibuka, memberi rasa gurih lembut tanpa rasa getir di tenggorokan.',
    Icon: ButterIcon,
  },
  {
    number: '02',
    title: 'Renyah tipis dan lumer di mulut',
    description:
      'Dipanggang tipis dan digulung rapi sebanyak 15 pcs per box (berat bersih 200gr), nyaman dinikmati anak-anak hingga orang tua.',
    Icon: EggRollIcon,
  },
  {
    number: '03',
    title: 'Bersertifikat Halal Indonesia',
    description:
      'Diproduksi rumahan di Cepu dengan bahan terpilih, kebersihan terjaga, dan sertifikasi Halal resmi tertera di kemasan.',
    Icon: HalalShieldIcon,
  },
];

export function WhyUs() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const photoParallaxY = useTransform(scrollYProgress, [0, 1], [22, -22]);

  return (
    <section
      id="keunikan"
      ref={sectionRef}
      aria-labelledby="tentang-heading"
      className="w-full py-16 sm:py-20 lg:py-24 bg-[#FFF9F2] border-b border-orange-100"
    >
      <div className="w-full max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* Left Editorial Photo Polaroid Frame with Subtle Scroll Parallax */}
        <motion.div
          style={prefersReducedMotion ? undefined : { y: photoParallaxY }}
          className="lg:col-span-5"
        >
          <div className="relative -rotate-1 rounded-3xl border-[3px] border-[#2D1810] bg-[#FFFDF9] p-3.5 sm:p-4 shadow-[7px_9px_0_#FF6B1A]">
            <div className="aspect-[3/2] lg:aspect-[4/3.5] rounded-2xl overflow-hidden border-2 border-[#2D1810]/15">
              <ProductImage
                src="/images/eggroll-tea-moment.jpg"
                alt="Sajian Egg Roll Waluh Khas Cepu di talenan kayu bersama teh hangat dan kemasan PumpkinutFood"
                width={1024}
                height={682}
                fallbackLabel="Momen santai bersama Egg Roll Waluh"
              />
            </div>

            <div className="mt-4 px-1.5 flex items-center justify-between gap-3">
              <div>
                <p className="font-hand font-bold text-2xl sm:text-3xl text-[#B53E00] leading-none">
                  Resep rumahan khas Cepu
                </p>
                <p className="mt-1 text-xs sm:text-sm font-semibold text-[#5E3E31]">
                  Blora, Jawa Tengah
                </p>
              </div>
              <span className="shrink-0 rounded-lg bg-[#ECFDF5] border border-[#047857] px-3 py-1 text-xs font-extrabold text-[#065F46]">
                Halal Indonesia
              </span>
            </div>
          </div>
        </motion.div>

        {/* Right Editorial Content: 1 Flagship Highlight + 3 Structured Rows */}
        <div className="lg:col-span-7">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <h2
              id="tentang-heading"
              className="font-display font-bold text-[clamp(1.85rem,3.8vw,3rem)] leading-[1.1] text-[#2D1810]"
            >
              KENAPA HARUS{' '}
              <span className="text-[#B53E00]">PUMPKINUTFOOD?</span>
            </h2>
            <p className="mt-3 text-base sm:text-lg text-[#5E3E31] leading-relaxed max-w-2xl">
              Setiap gulungan kami buat dengan bahan sederhana yang jujur: labu kuning matang, telur segar, dan butter pilihan agar rasa khas Cepu tetap terasa di setiap gigitan.
            </p>
          </motion.div>

          {/* Flagship Highlight Block */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="mt-7 rounded-2xl bg-[#FEF3C7] border-2 border-[#2D1810] p-5 sm:p-6 shadow-[4px_5px_0_#2D1810]"
          >
            <div className="flex items-start gap-4">
              <div className="shrink-0 w-12 h-12 rounded-xl bg-[#FFFDF9] border-2 border-[#2D1810] flex items-center justify-center">
                <PumpkinMark className="w-7 h-7" />
              </div>
              <div>
                <h3 className="font-display font-bold text-lg sm:text-xl text-[#2D1810]">
                  Waluh segar pilihan khas Cepu
                </h3>
                <p className="mt-1 text-sm sm:text-base text-[#2D1810]/90 leading-relaxed">
                  Menggunakan daging waluh (labu kuning) asli yang menghasilkan rasa manis alami serta warna kuning keemasan tanpa pewarna buatan.
                </p>
              </div>
            </div>
          </motion.div>

          {/* 3 Numbered Editorial Rows */}
          <ol className="mt-7 divide-y-2 divide-[#E65100]/18">
            {SUPPORTING_POINTS.map(({ number, title, description, Icon }, idx) => (
              <motion.li
                key={number}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{
                  duration: 0.45,
                  delay: 0.12 + idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="py-5 first:pt-2 last:pb-0 flex items-start gap-4"
              >
                <div className="shrink-0 flex items-center gap-3 pt-0.5">
                  <span className="font-display font-bold text-sm text-[#B53E00]">
                    {number}
                  </span>
                  <span className="w-11 h-11 rounded-xl bg-[#FFF9F2] border-2 border-[#2D1810]/18 flex items-center justify-center">
                    <Icon className="w-6 h-6" />
                  </span>
                </div>
                <div>
                  <h3 className="font-display font-bold text-base sm:text-lg text-[#2D1810]">
                    {title}
                  </h3>
                  <p className="mt-1 text-sm sm:text-[15px] text-[#5E3E31] leading-relaxed">
                    {description}
                  </p>
                </div>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
