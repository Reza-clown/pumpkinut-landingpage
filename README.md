# PumpkinutFood Landing Page

Landing page untuk **PumpkinutFood**, produk Egg Roll Waluh Khas Cepu (Blora, Jawa Tengah). Menampilkan cerita merek, keunggulan produk, galeri momen penyajian, katalog paket, dan pemesanan langsung melalui WhatsApp Business.

## Tech Stack

- React 19 + TypeScript
- Vite 6
- Tailwind CSS 4
- Framer Motion (animasi transisi dengan dukungan `prefers-reduced-motion`)
- Lenis (smooth scroll)
- Lucide React (ikon utilitas UI)

## Struktur Proyek

```text
public/
  images/              # Foto produk asli, wordmark, dan ikon merek
src/
  components/          # Seksi halaman (Navbar, Hero, Story, Marquee, WhyUs, Gallery, ProductShowcase, AuthenticityCta, Footer)
  config/
    whatsapp.ts        # Konfigurasi terpusat nomor & pesan WhatsApp Business
  data/
    products.ts        # Data paket produk dan galeri foto
  App.tsx              # Susunan utama halaman dan inisialisasi Lenis
  index.css            # Tema warna, tipografi, dan gaya tombol
```

## Konfigurasi Utama

- **Nomor & Pesan WhatsApp**: Ubah `WA_BUSINESS_NUMBER`, `WA_DEFAULT_MESSAGE`, dan `WA_CS_MESSAGE` di `src/config/whatsapp.ts`. Seluruh tombol WhatsApp (Navbar, katalog produk, CTA, dan Footer) menggunakan konfigurasi ini.
- **Data Produk & Galeri**: Perbarui harga, varian paket, atau foto produk di `src/data/products.ts` dan simpan aset gambar di `public/images/`.

## Menjalankan Proyek

Prasyarat: Node.js 18+.

```bash
npm install
npm run dev
```

Build produksi dan preview lokal:

```bash
npm run build
npm run preview
```
