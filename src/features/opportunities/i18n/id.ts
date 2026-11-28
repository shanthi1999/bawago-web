import type { OpportunitiesMessages } from './types';

export const id: OpportunitiesMessages = {
  seoTitle: 'Peluang',
  seoDescription:
    'Temukan kursi kosong, paket, sisa kapasitas bagasi, angkutan barang, hasil panen, masakan rumahan, penginapan, dan bantuan komunitas di BawaGo.',
  hero: {
    badge: 'Ekosistem inti kami · Cocokkan kapasitas dengan kebutuhan',
    escrow: 'Dilindungi Escrow SafeVault',
    title: 'Satu Platform. Peluang Tanpa Batas.',
    description:
      'Orang punya kebutuhan. Orang punya sesuatu untuk ditawarkan. BawaGo menghubungkan keduanya. Temukan kursi kosong, paket, sisa kapasitas bagasi, truk angkutan, hasil panen, masakan rumahan, penginapan, bantuan komunitas, dan penyelesaian dompet.',
    searchLabel: 'Cari peluang',
    searchPlaceholder: 'Cari berdasarkan kota, rute, atau kata kunci…',
    serviceLabel: 'Filter berdasarkan layanan',
    allServices: 'Semua 10 layanan platform',
    offer: 'Tawarkan kapasitas',
  },
  board: {
    eyebrow: 'Semua kapasitas yang tersedia',
    title: 'Peluang terbuka',
    count: (count) => `${count} peluang`,
    empty:
      'Belum ada peluang yang cocok dengan pencarian Anda. Coba kota, rute, atau layanan lain.',
    clear: 'Hapus filter',
    viewMatch: 'Lihat kecocokan',
    reviews: (count) => `(${count})`,
  },
  offer: {
    title: 'Ubah kapasitas yang belum terpakai menjadi penghasilan rutin',
    text: 'Punya kursi mobil kosong, sisa kilo bagasi, hasil panen, atau masakan dapur? Bergabunglah dengan ribuan mitra tepercaya.',
    action: 'Daftar profil',
  },
  principles: {
    eyebrow: 'Nilai kami',
    title: 'Dibangun di atas 5 prinsip utama',
    description:
      'Setiap perjalanan, serah terima paket, kilo bagasi, keranjang hasil segar, dan penginapan lokal berjalan di bawah filosofi komunitas tepercaya kami.',
    items: [
      {
        title: '1. Gunakan Lebih Baik',
        text: 'Manfaatkan perjalanan, kursi kendaraan, dan kapasitas yang belum terpakai daripada menambah perjalanan kosong.',
      },
      {
        title: '2. Kurangi Pemborosan',
        text: 'Kurangi emisi transportasi, cegah makanan terbuang, dan optimalkan ruang bagasi di setiap perjalanan.',
      },
      {
        title: '3. Untung Bersama',
        text: 'Penghasilan rekan yang adil dan transparan, langsung memberi imbalan kepada pelancong dan juru masak lokal.',
      },
      {
        title: '4. Hubungkan Orang',
        text: 'Membangun kembali ikatan komunitas yang tulus, percakapan bersama, dan keramahan manusia yang tepercaya.',
      },
      {
        title: '5. Lindungi Hari Esok',
        text: 'Kurangi jejak lingkungan dan wariskan udara, air, serta komunitas yang lebih bersih untuk generasi mendatang.',
      },
    ],
  },
  safevault: {
    title: '100% Escrow SafeVault & Verifikasi Identitas Pemerintah',
    text: 'Pembayaran dikunci dalam escrow dan hanya dilepas setelah kedua pihak mengonfirmasi penerimaan dan serah terima berhasil.',
  },
};
