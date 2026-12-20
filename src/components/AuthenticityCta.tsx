import { motion, useReducedMotion } from 'framer-motion';
import {
  WA_BUSINESS_NUMBER,
  WA_IS_PLACEHOLDER,
  getWhatsAppUrl,
} from '../config/whatsapp';
import {
  BoxPackIcon,
  BrandLogoMark,
  ButterIcon,
  HalalShieldIcon,
  WhatsAppIcon,
} from './BrandIcons';

const PACKAGING_FACTS = [
  {
    label: 'Sertifikasi',
    value: 'Halal Indonesia',
    detail: 'Logo Halal resmi tertera pada dus kemasan.',
    Icon: HalalShieldIcon,
  },
  {
    label: 'Bahan Lemak',
    value: 'Menggunakan Butter',
    detail: 'Wangi mentega gurih tanpa rasa serik.',
    Icon: ButterIcon,
  },
  {
    label: 'Takaran Isi',
    value: '15 Pcs (200gr)',
    detail: 'Isi padat per box untuk santai sekeluarga.',
    Icon: BoxPackIcon,
  },
  {
    label: 'Asal Produk',
    value: 'Khas Cepu, Blora',
    detail: 'Diolah dari waluh pilihan Jawa Tengah.',
    Icon: BrandLogoMark,
  },
];

export function AuthenticityCta() {
  const prefersReducedMotion = useReducedMotion();
  const waUrl = getWhatsAppUrl();

  return (
    <section
      id="kontak"
      aria-labelledby="kontak-heading"
      className="w-full py-16 sm:py-20 lg:py-24 bg-[#FFFDF9]"
    >
      <div className="w-full max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16 space-y-12">
        {/* Authentic Packaging Facts */}
        <div>
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-6">
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#2D1810]">
              Info Resmi pada Kemasan PumpkinutFood
            </h2>
            <p className="text-sm sm:text-base font-semibold text-[#5E3E31]">
              Sesuai keterangan di box Egg Roll Waluh Khas Cepu
            </p>
          </div>

          <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {PACKAGING_FACTS.map(({ label, value, detail, Icon }) => (
              <div
                key={label}
                className="rounded-2xl bg-[#FFF9F2] border-2 border-[#2D1810]/15 p-5 flex flex-col gap-2"
              >
                <div className="flex items-center justify-between">
                  <dt className="text-xs font-extrabold uppercase tracking-wide text-[#5E3E31]">
                    {label}
                  </dt>
                  <Icon className="w-6 h-6 shrink-0" />
                </div>
                <dd className="font-display font-bold text-xl text-[#2D1810] leading-tight">
                  {value}
                </dd>
                <p className="text-sm text-[#5E3E31] leading-relaxed">{detail}</p>
              </div>
            ))}
          </dl>
        </div>

        {/* High-Impact Warm Pumpkin Orange WhatsApp Business CTA Banner */}
        <motion.div
          id="pesan-langsung"
          initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="relative scroll-mt-28 overflow-hidden rounded-[26px] border-[3px] border-[#2D1810] bg-gradient-to-br from-[#FF8C42] via-[#FF6B1A] to-[#F97316] p-7 sm:p-10 lg:p-14 shadow-[7px_9px_0_#2D1810]"
        >
          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-2xl">
              <p className="font-hand font-bold text-2xl sm:text-3xl text-[#2D1810]">
                Pesan langsung dari dapur kami di Cepu
              </p>
              <h2
                id="kontak-heading"
                className="mt-1.5 font-display font-bold text-[clamp(1.75rem,3.6vw,2.75rem)] leading-[1.1] text-[#2D1810]"
              >
                Siap Menikmati Renyahnya Egg Roll Waluh Khas Cepu?
              </h2>
              <p className="mt-3.5 text-sm sm:text-base lg:text-lg font-semibold text-[#2D1810]/90 leading-relaxed">
                Langsung hubungi WhatsApp Business kami untuk tanya ketersediaan stok terbaru, request kartu ucapan, dan cek estimasi ongkir ke kota Anda.
              </p>

              {WA_IS_PLACEHOLDER && (
                <p className="mt-4 inline-block rounded-xl bg-[#FFFDF9] border border-[#2D1810] px-3.5 py-1.5 text-xs font-bold text-[#2D1810]">
                  Catatan: Nomor WhatsApp Business saat ini masih placeholder ({WA_BUSINESS_NUMBER}) di src/config/whatsapp.ts.
                </p>
              )}
            </div>

            <div className="flex flex-col sm:flex-row lg:flex-col gap-3.5 shrink-0">
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-tactile-wa inline-flex items-center justify-center gap-2.5 rounded-full px-8 min-h-[54px] font-display font-bold text-base tracking-wide"
              >
                <WhatsAppIcon className="w-5 h-5 shrink-0" />
                <span>Chat WhatsApp Sekarang</span>
              </a>

              <a
                href="#paket"
                className="btn-tactile-dark inline-flex items-center justify-center rounded-full px-8 min-h-[50px] font-display font-bold text-sm sm:text-base"
              >
                <span>Lihat Pilihan Paket</span>
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
