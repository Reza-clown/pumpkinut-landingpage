import { motion, useReducedMotion } from 'framer-motion';
import { EggRollIcon, PumpkinMark } from './BrandIcons';
import { ProductImage } from './ProductImage';

export function Story() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="tentang"
      aria-labelledby="story-heading"
      className="relative w-full overflow-hidden bg-[#FFFDF9] py-16 sm:py-20 lg:py-24"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.08]"
        style={{
          backgroundImage:
            'radial-gradient(circle at 1px 1px, #B53E00 1px, transparent 0)',
          backgroundSize: '18px 18px',
        }}
      />

      <div className="relative mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-16">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-3xl text-center"
        >
          <div className="inline-flex items-center gap-2 rounded-full border-2 border-[#E65100]/25 bg-[#FEF3C7] px-4 py-2 text-xs font-extrabold tracking-[0.18em] text-[#B53E00]">
            <PumpkinMark className="h-4 w-4" />
            CERITA PUMPKINUTFOOD
          </div>
          <h2
            id="story-heading"
            className="mt-5 font-display text-[clamp(2.35rem,6vw,5.25rem)] font-extrabold leading-[0.94] uppercase text-[#2D1810]"
          >
            Dari Resep Nenek
            <span className="mt-2 block font-hand text-[clamp(2.15rem,5vw,4.6rem)] normal-case text-[#B53E00]">
              ke rasa favorit
            </span>
          </h2>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 items-stretch gap-6 lg:mt-16 lg:grid-cols-[1fr_1.08fr_1fr] lg:gap-5 xl:gap-8">
          <motion.article
            initial={prefersReducedMotion ? false : { opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex min-h-[280px] flex-col justify-between rounded-[28px] border-[3px] border-[#2D1810] bg-[#FFF9F2] p-6 shadow-[7px_8px_0_#F4A236] sm:p-8"
          >
            <div>
              <p className="font-display text-6xl font-extrabold leading-none text-[#F4A236] sm:text-7xl">
                2011
              </p>
              <span className="mt-3 inline-block rounded-full bg-[#2D1810] px-3 py-1 text-xs font-extrabold tracking-wide text-[#FFFDF9]">
                AWAL SEBUAH WARISAN
              </span>
              <motion.div
                aria-hidden="true"
                animate={prefersReducedMotion ? undefined : { y: [0, -6, 0], rotate: [3, -3, 3] }}
                transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
                className="mt-6 flex items-center gap-3"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-[#2D1810] bg-[#FFFDF9] shadow-[3px_4px_0_#F4A236]">
                  <EggRollIcon className="h-9 w-9" />
                </div>
                <PumpkinMark className="h-12 w-12" />
                <span className="h-2 w-2 rounded-full bg-[#2D1810]" />
                <span className="h-2 w-2 rounded-full bg-[#F4A236]" />
                <span className="h-2 w-2 rounded-full bg-[#B53E00]" />
              </motion.div>
            </div>
            <div className="mt-8">
              <p className="text-base leading-relaxed text-[#5E3E31] sm:text-lg">
                Sejak tahun itu, resep egg roll waluh warisan keluarga kami hadir sebagai camilan sederhana yang penuh kenangan.
              </p>
              <p className="mt-4 border-t-2 border-dashed border-[#F4A236]/60 pt-4 font-hand text-2xl font-bold text-[#B53E00]">
                Resep nenek, rasa yang tetap hidup.
              </p>
            </div>
          </motion.article>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.94, y: 18 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="relative order-first lg:order-none"
          >
            <div className="-rotate-2 rounded-[30px] border-[3px] border-[#2D1810] bg-[#FFFDF9] p-3 shadow-[8px_10px_0_#2D1810]">
              <div className="aspect-[4/3] overflow-hidden rounded-[20px] border-2 border-[#2D1810]/15 lg:aspect-[5/6]">
                <ProductImage
                  src="/images/eggroll-board-warm.jpg"
                  alt="Egg Roll Waluh PumpkinutFood tersaji hangat sebagai warisan rasa keluarga"
                  width={682}
                  height={1024}
                  fallbackLabel="Kelezatan warisan keluarga"
                  className="object-center"
                />
              </div>
              <p className="px-2 py-3 text-center font-hand text-2xl font-bold text-[#B53E00] sm:text-3xl">
                Diracik dari rasa &amp; kenangan
              </p>
            </div>
          </motion.div>

          <motion.article
            initial={prefersReducedMotion ? false : { opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex min-h-[280px] flex-col justify-between rounded-[28px] border-[3px] border-[#2D1810] bg-[#FEF3C7] p-6 shadow-[7px_8px_0_#B53E00] sm:p-8"
          >
            <div>
              <p className="font-display text-6xl font-extrabold leading-none text-[#B53E00] sm:text-7xl">
                2023
              </p>
              <span className="mt-3 inline-block rounded-full border-2 border-[#2D1810] bg-[#FFFDF9] px-3 py-1 text-xs font-extrabold tracking-wide text-[#2D1810]">
                RASA FAVORIT DIHADIRKAN
              </span>
              <motion.div
                aria-hidden="true"
                animate={prefersReducedMotion ? undefined : { y: [0, -6, 0], rotate: [-3, 3, -3] }}
                transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
                className="mt-6 flex items-center gap-3"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-[#2D1810] bg-[#FFFDF9] shadow-[3px_4px_0_#F4A236]">
                  <PumpkinMark className="h-9 w-9" />
                </div>
                <EggRollIcon className="h-12 w-12" />
                <span className="h-2 w-2 rounded-full bg-[#B53E00]" />
                <span className="h-2 w-2 rounded-full bg-[#F4A236]" />
                <span className="h-2 w-2 rounded-full bg-[#2D1810]" />
              </motion.div>
            </div>
            <div className="mt-8">
              <p className="text-base leading-relaxed text-[#5E3E31] sm:text-lg">
                Kami mengubah resep agar mendekati rasa egg roll favorit yang kami sukai. Gulungan boleh berbeda, tetapi rasa istimewanya tetap sama.
              </p>
              <p className="mt-4 border-t-2 border-dashed border-[#B53E00]/25 pt-4 font-hand text-2xl font-bold text-[#B53E00]">
                Dari dapur keluarga, untuk semua keluarga.
              </p>
            </div>
          </motion.article>
        </div>

        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.55, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mt-10 max-w-4xl rounded-[26px] border-[3px] border-[#2D1810] bg-[#FFFDF9] px-6 py-7 text-center shadow-[6px_7px_0_#F4A236] sm:px-10 sm:py-8"
        >
          <p className="text-sm font-extrabold uppercase tracking-[0.16em] text-[#B53E00]">
            Impian kami
          </p>
          <p className="mt-3 font-display text-xl font-bold leading-relaxed text-[#2D1810] sm:text-2xl">
            Warga lokal dapat menikmati egg roll waluh yang lezat dan premium,
            <span className="text-[#B53E00]"> tanpa perlu mahal.</span>
          </p>
          <p className="mt-5 font-hand text-3xl font-bold text-[#2D1810] sm:text-4xl">
            “Kelezatan warisan terwujud dalam setiap gigitan.”
          </p>
        </motion.div>
      </div>
    </section>
  );
}
