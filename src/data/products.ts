export interface Product {
  id: string;
  name: string;
  shortName: string;
  subtitle: string;
  weightInfo: string;
  badge: 'TOP' | 'FAVORIT' | 'HEMAT';
  price: number;
  originalPrice?: number;
  savingsLabel?: string;
  image: string;
  imageWidth: number;
  imageHeight: number;
  alt: string;
  description: string;
  highlights: string[];
  whatsappMessage: string;
}

export interface GalleryMoment {
  id: string;
  title: string;
  caption: string;
  pairingTag: string;
  image: string;
  imageWidth: number;
  imageHeight: number;
  alt: string;
  layout: 'wide' | 'tall' | 'standard';
}

export const PRODUCTS: Product[] = [
  {
    id: 'eggroll-original-1box',
    name: 'Egg Roll Waluh Original (1 Box)',
    shortName: '1 Box Original',
    subtitle: 'Isi 15 pcs, berat bersih 200gr',
    weightInfo: '15 Pcs / 200gr',
    badge: 'TOP',
    price: 35000,
    image: '/images/eggroll-box-front.jpg',
    imageWidth: 682,
    imageHeight: 1024,
    alt: 'Kemasan 1 box PumpkinutFood Egg Roll Waluh Khas Cepu isi 15 pcs dengan butter asli',
    description:
      'Pilihan pas untuk mencicipi renyah lembutnya egg roll waluh khas Cepu saat bersantai di rumah.',
    highlights: ['Isi 15 pcs renyah', 'Berat bersih 200gr', 'Menggunakan butter asli'],
    whatsappMessage:
      'Halo PumpkinutFood! Saya mau pesan Egg Roll Waluh Original (1 Box - Rp 35.000). Apakah stok ready?',
  },
  {
    id: 'paket-santai-2box',
    name: 'Paket Santai Keluarga (2 Box)',
    shortName: 'Paket Santai (2 Box)',
    subtitle: 'Isi 30 pcs, gratis kartu ucapan',
    weightInfo: '30 Pcs / 400gr',
    badge: 'FAVORIT',
    price: 66000,
    originalPrice: 70000,
    savingsLabel: 'Hemat Rp 4.000',
    image: '/images/eggroll-pack-full.jpg',
    imageWidth: 682,
    imageHeight: 1024,
    alt: 'Sajian PumpkinutFood Egg Roll Waluh Khas Cepu bersama telur segar, piring kayu, dan secangkir teh hangat',
    description:
      'Stok camilan sore untuk menemani obrolan hangat keluarga di ruang tamu, lengkap dengan kartu ucapan.',
    highlights: ['2 box (total 30 pcs)', 'Gratis kartu ucapan', 'Cocok untuk jamuan tamu'],
    whatsappMessage:
      'Halo PumpkinutFood! Saya mau pesan Paket Santai Keluarga (2 Box - Rp 66.000). Apakah stok ready?',
  },
  {
    id: 'paket-oleholeh-3box',
    name: 'Paket Oleh-Oleh Khas Cepu (3 Box)',
    shortName: 'Paket Oleh-Oleh (3 Box)',
    subtitle: 'Isi 45 pcs, bonus tote bag eksklusif',
    weightInfo: '45 Pcs / 600gr',
    badge: 'HEMAT',
    price: 95000,
    originalPrice: 105000,
    savingsLabel: 'Hemat Rp 10.000',
    image: '/images/hero-box-eggroll.jpg',
    imageWidth: 682,
    imageHeight: 1024,
    alt: 'Tumpukan Egg Roll Waluh di talenan kayu bersama kemasan PumpkinutFood dan segelas teh hangat',
    description:
      'Paket paling hemat untuk buah tangan kerabat, rekan kerja, atau hantaran spesial dari Cepu.',
    highlights: ['3 box (total 45 pcs)', 'Bonus tote bag eksklusif', 'Siap dibawa sebagai hantaran'],
    whatsappMessage:
      'Halo PumpkinutFood! Saya mau pesan Paket Oleh-Oleh Khas Cepu (3 Box - Rp 95.000). Apakah stok ready?',
  },
];

export const GALLERY_MOMENTS: GalleryMoment[] = [
  {
    id: 'moment-tea',
    title: 'Cocok dengan teh hangat',
    caption:
      'Manis alami waluh dan wangi butter bertemu seduhan teh tawar atau teh melati hangat di sore hari.',
    pairingTag: 'Sore bersama keluarga',
    image: '/images/eggroll-tea-moment.jpg',
    imageWidth: 1024,
    imageHeight: 682,
    alt: 'Tumpukan Egg Roll Waluh renyah di atas talenan kayu bersama segelas teh hangat dan kemasan PumpkinutFood',
    layout: 'wide',
  },
  {
    id: 'moment-coffee',
    title: 'Teman kopi santai',
    caption:
      'Tekstur gulungan tipis yang renyah saat digigit dan cepat lumer di mulut, pas menemani secangkir kopi tubruk maupun susu.',
    pairingTag: 'Teman kerja & santai',
    image: '/images/eggroll-closeup-wood.jpg',
    imageWidth: 682,
    imageHeight: 1024,
    alt: 'Tampilan dekat lapisan gulungan tipis Egg Roll Waluh berwarna kuning keemasan di talenan kayu',
    layout: 'standard',
  },
  {
    id: 'moment-gift',
    title: 'Oleh-oleh khas Cepu',
    caption:
      'Dikemas rapi dalam dus bergambar hangat keluarga dengan segel rapat, praktis dibawa pulang untuk orang terdekat.',
    pairingTag: 'Hantaran siap bawa',
    image: '/images/eggroll-plate-closeup.jpg',
    imageWidth: 682,
    imageHeight: 1024,
    alt: 'Egg Roll Waluh tersusun di piring kayu bersama secangkir teh hangat dan keranjang telur',
    layout: 'standard',
  },
];

export function formatRupiah(amount: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  })
    .format(amount)
    .replace('Rp', 'Rp ');
}
