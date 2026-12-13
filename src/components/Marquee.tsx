import { useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { PumpkinMark } from './BrandIcons';

const MARQUEE_ITEMS = [
  'EGG ROLL WALUH KHAS CEPU',
  'MENGGUNAKAN BUTTER ASLI',
  'BERSERTIFIKAT HALAL INDONESIA',
  'ISI 15 PCS RENYAH (200GR)',
  'TEMAN SANTAI BERSAMA KELUARGA',
];

export function Marquee() {
  const [paused, setPaused] = useState(false);

  return (
    <section
      aria-label="Keunggulan singkat Egg Roll Waluh PumpkinutFood"
      className="relative w-full overflow-hidden border-y-[3px] border-[#2D1810] bg-[#F4A236] text-[#2D1810]"
    >
      {/* Full-width edge-to-edge scrolling strip */}
      <div className="w-full py-4 overflow-hidden">
        <div
          className="marquee-track flex items-center gap-8"
          data-paused={paused ? 'true' : 'false'}
        >
          {[0, 1, 2, 3].map((dupIndex) => (
            <div
              key={dupIndex}
              aria-hidden={dupIndex > 0}
              className="flex items-center gap-8 shrink-0 pr-8"
            >
              {MARQUEE_ITEMS.map((item) => (
                <span
                  key={`${dupIndex}-${item}`}
                  className="inline-flex items-center gap-4 font-display font-bold text-sm sm:text-base tracking-wide text-[#2D1810] whitespace-nowrap"
                >
                  <PumpkinMark className="w-5 h-5 shrink-0" />
                  <span>{item}</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Harmonized accessible Pause/Play control blended seamlessly on right edge (R-39) */}
      <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3 sm:pr-5 pl-10 bg-gradient-to-l from-[#F4A236] via-[#F4A236]/95 to-transparent">
        <button
          type="button"
          onClick={() => setPaused((prev) => !prev)}
          aria-pressed={paused}
          aria-label={paused ? 'Putar teks berjalan' : 'Jeda teks berjalan'}
          className="pointer-events-auto inline-flex items-center justify-center gap-1.5 rounded-full bg-[#2D1810] text-[#FFFDF9] border-2 border-[#2D1810] px-3.5 min-h-[44px] min-w-[44px] text-xs font-extrabold hover:bg-[#462619] active:translate-y-0.5 transition-colors"
        >
          {paused ? (
            <>
              <Play className="w-3.5 h-3.5" strokeWidth={2.6} aria-hidden="true" />
              <span className="hidden sm:inline">Putar</span>
            </>
          ) : (
            <>
              <Pause className="w-3.5 h-3.5" strokeWidth={2.6} aria-hidden="true" />
              <span className="hidden sm:inline">Jeda</span>
            </>
          )}
        </button>
      </div>
    </section>
  );
}
