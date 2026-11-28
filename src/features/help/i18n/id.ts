import type { HelpMessages } from './types';

export const id: HelpMessages = {
  seoTitle: 'Pusat Bantuan',
  seoDescription:
    'Panduan operasional, pedoman kepercayaan, dan bantuan terverifikasi untuk setiap layanan BawaGo serta BawaGo Wallet.',
  hero: {
    badge: 'Ekosistem inti kami · Pusat bantuan & operasional',
    title: 'Bagaimana kami bisa membantu Anda?',
    description:
      'Panduan operasional, pedoman kepercayaan, dan bantuan terverifikasi untuk seluruh 9 layanan inti BawaGo serta BawaGo Wallet.',
    searchLabel: 'Cari topik bantuan',
    searchPlaceholder: 'Cari topik, misalnya escrow, bagasi, verifikasi pengemudi…',
    popularLabel: 'Populer:',
    popularTerms: [
      'Escrow SafeVault',
      'Verifikasi Pengemudi',
      'Segel Anti-Rusak',
      'Penimbangan Bagasi',
      'Higiene Makanan Rumahan',
      'Hasil Panen Organik',
      'Verifikasi ID Host',
      'Penarikan Dompet',
    ],
  },
  trust: {
    title: 'Kepercayaan sekilas',
    items: [
      {
        label: 'Respons kepercayaan & keselamatan',
        value: '< 15 menit',
        text: 'Rata-rata waktu peninjauan',
      },
      {
        label: 'Perlindungan escrow SafeVault',
        value: '100%',
        text: 'Terenkripsi & ditahan per tahap',
      },
      {
        label: 'Anggota terverifikasi ID',
        value: 'ID Pemerintah',
        text: 'Pemeriksaan ID pemerintah & foto di seluruh layanan',
      },
    ],
  },
  directory: {
    eyebrow: 'Semua layanan kami',
    title: 'Pilih layanan untuk panduan langkah demi langkah',
    description:
      'Pedoman operasional, daftar periksa keselamatan, dan aturan pasar yang terverifikasi untuk setiap layanan BawaGo.',
    open: 'Buka layanan',
  },
  faq: {
    eyebrow: 'Sering dijawab',
    title: 'Pertanyaan komunitas',
    description: 'Pilih topik di sebelah kiri untuk melihat jawaban layanan tersebut.',
    all: 'Semua topik',
    general: 'Mulai di sini',
    count: (n) => `${n} jawaban`,
    empty:
      'Tidak ada pertanyaan yang cocok dengan pencarian Anda. Coba kata kunci atau topik lain.',
    clear: 'Hapus pencarian',
    generalQuestion: 'Bagaimana BawaGo menghubungkan orang, perjalanan, dan kapasitas?',
    generalAnswer:
      'BawaGo mencocokkan individu dengan kebutuhan tertentu (misalnya mengirim paket, memesan kursi mobil kosong, mencari masakan daerah yang autentik, atau mendapatkan barang langka) langsung dengan pelancong atau warga setempat yang memiliki kapasitas, rute perjalanan, atau keterampilan yang tersedia. Kedua pihak menyepakati syarat yang transparan, yang diverifikasi melalui kerangka komunitas kami.',
  },
  assistance: {
    title: 'Butuh bantuan yang lebih personal?',
    text: 'Baik Anda sedang mengatur pengiriman paket jarak jauh, memverifikasi berat kilo bagasi di bandara, atau mengelola pencairan escrow SafeVault per tahap, tim dukungan kami siap membantu.',
    call: 'Telepon hotline',
    email: 'Kirim email',
    chat: 'Chat dengan CS',
    chatText: 'CLEO & BawaBot, asisten virtual kami yang ramah, tersedia 24/7.',
    hours: 'Senin - Minggu (09:00 - 18:00)',
  },
};
