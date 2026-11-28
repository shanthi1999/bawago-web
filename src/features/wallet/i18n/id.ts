import type { WalletMessages } from './types';

export const id: WalletMessages = {
  dateLocale: 'id-ID',
  highlight: {
    eyebrow: 'BawaGo Wallet · Dompet digital Anda',
    title: 'Antarmuka pembayaran terpadu di seluruh layanan BawaGo',
    description:
      'Lihat saldo, isi dana, bayar layanan, terima pembayaran, transfer, dan bayar dengan QR melalui mitra keuangan berlisensi.',
    points: [
      {
        title: 'Berlisensi & aman',
        text: 'Diproses melalui mitra keuangan lokal yang disetujui.',
      },
      {
        title: 'Transaksi instan',
        text: 'Bayar, transfer, dan terima pembayaran dalam hitungan detik.',
      },
      {
        title: 'Beragam metode pembayaran',
        text: 'Saldo dompet, transfer bank, dan pembayaran QR.',
      },
    ],
    open: 'Buka BawaGo Wallet',
    viewBalance: 'Lihat saldo saya',
    paymentSuccess: 'Pembayaran berhasil',
  },
  activity: 'Aktivitas terbaru',
  seeAll: 'Lihat semua',
  filtersLabel: 'Saring transaksi',
  filters: { all: 'Semua', credit: 'Uang masuk', debit: 'Uang keluar' },
  empty: 'Belum ada transaksi.',
  balance: {
    total: 'Total saldo',
    show: 'Tampilkan saldo',
    hide: 'Sembunyikan saldo',
    moneyIn: 'Uang masuk',
    moneyOut: 'Uang keluar',
    points: 'Poin',
  },
  actions: { topUp: 'Isi saldo', pay: 'Bayar', transfer: 'Transfer', scan: 'Pindai QR' },
  page: {
    seoDescription:
      'BawaGo Wallet: lihat saldo, isi dana, bayar layanan, terima pembayaran, dan bayar dengan QR melalui mitra berlisensi.',
    home: 'Beranda',
    crumb: 'Dompet',
    titleLead: 'Uang Anda, di',
    titleAccent: 'setiap perjalanan.',
    description:
      'Antarmuka pembayaran di seluruh layanan BawaGo yang berpartisipasi, melalui mitra lokal yang disetujui.',
    rewardsTitle: 'Kumpulkan poin di setiap perjalanan',
    rewardsText: 'Tukarkan dengan diskon di seluruh layanan BawaGo.',
    howEyebrow: 'Cara kerja',
    howTitle: 'Sederhana, aman, dan dibuat untuk semua orang',
    steps: [
      {
        title: 'Isi saldo',
        text: 'Tambah dana lewat transfer bank, virtual account, atau gerai mitra.',
      },
      {
        title: 'Bayar di mana saja',
        text: 'Gunakan saldo di semua layanan BawaGo atau pindai QR.',
      },
      {
        title: 'Terima pembayaran',
        text: 'Penyedia menerima pembayaran langsung ke dompet setelah setiap pekerjaan.',
      },
    ],
    assurances: [
      {
        title: 'Mitra berlisensi',
        text: 'Dana disimpan dan diproses oleh lembaga keuangan lokal yang disetujui.',
      },
      {
        title: 'PIN & biometrik',
        text: 'Setiap pembayaran dilindungi PIN atau biometrik perangkat.',
      },
      {
        title: 'Pembayaran QR',
        text: 'Pindai dan bayar di merchant dan penyedia yang berpartisipasi.',
      },
      {
        title: 'Satu aplikasi',
        text: 'Bayar perjalanan, paket, makanan, dan penginapan dari satu saldo.',
      },
    ],
  },
};
