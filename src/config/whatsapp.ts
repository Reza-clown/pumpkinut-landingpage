// Konfigurasi Terpusat WhatsApp Business PumpkinutFood
// PENGINGAT: Ganti WA_BUSINESS_NUMBER di bawah dengan nomor WhatsApp Business aktif (format 628xxxxxxxxxx tanpa tanda + atau spasi)
export const WA_BUSINESS_NUMBER = '628XXXXXXXXXX';

export const WA_IS_PLACEHOLDER = WA_BUSINESS_NUMBER.includes('X');

export const WA_DEFAULT_MESSAGE =
  'Halo PumpkinutFood! Saya ingin tanya-tanya dan pesan Egg Roll Waluh Khas Cepu.';

export function getWhatsAppUrl(message: string = WA_DEFAULT_MESSAGE): string {
  return `https://wa.me/${WA_BUSINESS_NUMBER}?text=${encodeURIComponent(message)}`;
}
