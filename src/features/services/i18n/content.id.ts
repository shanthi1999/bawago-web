import type { ServiceText } from '../types/service.types';

export const serviceTextId: Record<string, ServiceText> = {
  ride: {
    tagline: 'Dalam Kota, Antarkota & Berbagi Tumpangan',
    summary:
      'Sampai ke tujuan bersama pengemudi terverifikasi, untuk perjalanan singkat dalam kota maupun antarkota.',
    hero: {
      title: 'Setiap perjalanan, lebih cerdas.',
      description:
        'Pesan perjalanan dalam kota dalam hitungan menit, rencanakan perjalanan antarkota, atau berbagi kursi dengan pelancong searah dan bagi biayanya.',
    },
    highlights: [
      'Pengemudi terverifikasi',
      'Tarif di muka',
      'Pelacakan perjalanan langsung',
      'Bagikan perjalanan ke keluarga',
    ],
    offerings: [
      {
        title: 'Dalam Kota',
        description:
          'Penjemputan cepat untuk komuter harian, keperluan, dan perjalanan ke bandara.',
      },
      {
        title: 'Antarkota',
        description: 'Perjalanan jarak jauh yang nyaman antarkota dengan jadwal keberangkatan.',
      },
      {
        title: 'Berbagi Tumpangan',
        description: 'Isi kursi kosong di perjalanan yang sudah ada dan bagi tarif secara adil.',
      },
    ],
    steps: [
      {
        title: 'Tentukan rute',
        description: 'Masukkan titik jemput dan tujuan, pilih Dalam Kota, Antarkota, atau Berbagi.',
      },
      {
        title: 'Temukan pengemudi',
        description: 'Lihat tarif di muka dan dapatkan pengemudi terverifikasi terdekat.',
      },
      {
        title: 'Berangkat dan bayar',
        description: 'Lacak perjalanan secara langsung dan bayar dengan BawaGo Wallet atau tunai.',
      },
    ],
    faqs: [
      {
        question: 'Bagaimana pengemudi BawaGo diverifikasi?',
        answer:
          'Pengemudi menjalani pemeriksaan identitas, peninjauan dokumen kendaraan, dan KYC sesuai regulasi setempat sebelum menerima perjalanan.',
      },
      {
        question: 'Bisakah saya membagikan perjalanan ke keluarga?',
        answer:
          'Ya. Bagikan tautan pelacakan langsung agar siapa pun dapat mengikuti perjalanan Anda hingga tiba.',
      },
      {
        question: 'Bagaimana tarif dihitung?',
        answer:
          'Tarif ditampilkan di muka berdasarkan jarak, waktu, dan jenis perjalanan, jadi tidak ada kejutan.',
      },
      {
        question: 'Metode pembayaran apa saja yang didukung?',
        answer:
          'Bayar dengan BawaGo Wallet, pembayaran QR melalui mitra berlisensi, atau tunai jika tersedia.',
      },
    ],
  },
  parcel: {
    tagline: 'Kurir Komunitas',
    summary: 'Kirim paket melalui kurir komunitas tepercaya yang sudah searah dengan rute Anda.',
    hero: {
      title: 'Titipkan pada yang sudah searah.',
      description:
        'Kurir komunitas mengantar paket Anda di hari yang sama dalam kota atau sepanjang rute perjalanan mereka, dengan biaya jauh lebih hemat.',
    },
    highlights: [
      'Pengiriman hari yang sama',
      'Bukti pengiriman',
      'Pelacakan paket langsung',
      'Barang terlindungi',
    ],
    offerings: [
      { title: 'Instan', description: 'Penjemputan dan pengiriman sesuai permintaan dalam kota.' },
      { title: 'Hari yang Sama', description: 'Pengiriman terjangkau sebelum hari berakhir.' },
      { title: 'Cocok Rute', description: 'Temukan kurir yang bepergian antarkota.' },
    ],
    steps: [
      {
        title: 'Pesan penjemputan',
        description: 'Tambahkan lokasi jemput, tujuan, dan ukuran paket.',
      },
      {
        title: 'Kurir menjemput',
        description: 'Kurir terverifikasi terdekat mengambil paket Anda.',
      },
      {
        title: 'Lacak sampai pintu',
        description: 'Ikuti pengiriman secara langsung dan terima bukti foto saat tiba.',
      },
    ],
    faqs: [
      {
        question: 'Apa saja yang bisa saya kirim?',
        answer: 'Dokumen, barang kecil, dan paket sesuai pedoman ukuran dan keamanan.',
      },
      {
        question: 'Apakah paket saya terlindungi?',
        answer: 'Paket yang memenuhi syarat dilindungi melalui mitra kami.',
      },
    ],
  },
  cargo: {
    tagline: 'Angkutan Besar & Kargo',
    summary:
      'Pindahkan barang besar, perabot, dan kargo dengan pikap, van, dan truk sesuai permintaan.',
    hero: {
      title: 'Muatan berat, ditangani dengan ringan.',
      description:
        'Dari pindahan rumah hingga kargo bisnis, pesan kendaraan yang tepat beserta pembantu angkut dalam beberapa ketukan.',
    },
    highlights: ['Pikap hingga truk', 'Pembantu angkut', 'Akun bisnis', 'Pindahan terjadwal'],
    offerings: [
      { title: 'Pikap & Van', description: 'Pindahan kecil dan pengiriman ritel.' },
      { title: 'Truk Kargo', description: 'Muatan besar antar gudang dan antarkota.' },
      { title: 'Logistik Bisnis', description: 'Kargo rutin dengan faktur untuk UMKM.' },
    ],
    steps: [
      {
        title: 'Jelaskan muatan',
        description: 'Pilih jenis kendaraan, tambahkan barang dan pembantu bila perlu.',
      },
      { title: 'Dapatkan penawaran', description: 'Lihat harga transparan sebelum konfirmasi.' },
      {
        title: 'Pindah dengan tenang',
        description: 'Lacak kendaraan secara langsung hingga pengiriman selesai.',
      },
    ],
    faqs: [
      {
        question: 'Bisakah saya memesan pembantu angkut?',
        answer: 'Ya, tambahkan pembantu angkut saat memesan kendaraan.',
      },
      {
        question: 'Apakah mendukung bisnis?',
        answer: 'Akun bisnis mendapatkan penjemputan terjadwal dan faktur bulanan.',
      },
    ],
  },
  baggage: {
    tagline: 'Ruang Bagasi & Kargo',
    summary:
      'Bagikan ruang bagasi kosong saat bepergian atau titipkan barang pada pelancong yang searah.',
    hero: {
      title: 'Ubah ruang bagasi kosong jadi penghasilan.',
      description:
        'Pelancong mendapat penghasilan dari jatah bagasi yang tidak terpakai, pengirim mendapat pengiriman antarkota yang terjangkau.',
    },
    highlights: [
      'Hasilkan dari ruang kosong',
      'Pelancong terverifikasi',
      'Deklarasi barang',
      'Serah terima aman',
    ],
    offerings: [
      {
        title: 'Daftarkan Ruang',
        description: 'Pelancong mencantumkan kapasitas bagasi per perjalanan.',
      },
      { title: 'Kirim Barang', description: 'Temukan pelancong di rute Anda dan pesan ruangnya.' },
      {
        title: 'Serah Terima Aman',
        description: 'Kode dan foto saat penjemputan dan pengantaran.',
      },
    ],
    steps: [
      { title: 'Cari perjalanan', description: 'Cari pelancong berdasarkan rute dan tanggal.' },
      { title: 'Pesan ruang', description: 'Deklarasikan barang dan konfirmasi harga.' },
      {
        title: 'Serahkan dengan aman',
        description: 'Verifikasi dengan kode di kedua ujung perjalanan.',
      },
    ],
    faqs: [
      {
        question: 'Barang apa saja yang diperbolehkan?',
        answer: 'Hanya barang yang diizinkan maskapai, bea cukai, dan hukum setempat.',
      },
      {
        question: 'Bagaimana pelancong dibayar?',
        answer: 'Pembayaran masuk ke BawaGo Wallet setelah pengiriman dikonfirmasi.',
      },
    ],
  },
  'home-food': {
    tagline: 'Juru Masak & Dapur Rumahan',
    summary: 'Pesan masakan rumahan autentik dari dapur terverifikasi di sekitar Anda.',
    hero: {
      title: 'Makanan asli dari rumah sungguhan.',
      description:
        'Temukan juru masak rumahan terdekat, pesan makanan harian lebih awal, dan dukung dapur lokal.',
    },
    highlights: [
      'Dapur terverifikasi',
      'Menu harian',
      'Langganan makanan',
      'Dukung juru masak lokal',
    ],
    offerings: [
      { title: 'Makanan Harian', description: 'Menu segar dari juru masak rumahan setiap hari.' },
      { title: 'Langganan', description: 'Paket makan siang atau malam mingguan.' },
      { title: 'Jadi Juru Masak', description: 'Ubah dapur Anda menjadi usaha kecil.' },
    ],
    steps: [
      { title: 'Jelajahi dapur', description: 'Lihat menu dari juru masak di dekat Anda.' },
      { title: 'Pesan atau berlangganan', description: 'Pilih satu menu atau paket mingguan.' },
      { title: 'Diantar hangat', description: 'Lacak pesanan hingga ke depan pintu.' },
    ],
    faqs: [
      {
        question: 'Bagaimana dapur diverifikasi?',
        answer:
          'Juru masak menyelesaikan pemeriksaan identitas dan pedoman kebersihan sebelum tampil.',
      },
      {
        question: 'Bisakah saya menjadi juru masak rumahan?',
        answer: 'Ya, daftar di aplikasi dan mulai berjualan setelah disetujui.',
      },
    ],
  },
  host: {
    tagline: 'Akomodasi & Ruang',
    summary:
      'Pesan kamar, rumah, dan ruang, atau jadi tuan rumah dan hasilkan dari apa yang sudah Anda miliki.',
    hero: {
      title: 'Menginap lokal. Jadi tuan rumah lokal.',
      description:
        'Temukan penginapan dan ruang di berbagai kota, atau daftarkan kamar, rumah, atau tempat acara Anda untuk tamu.',
    },
    highlights: [
      'Tuan rumah terverifikasi',
      'Menginap fleksibel',
      'Ruang acara',
      'Pembayaran aman',
    ],
    offerings: [
      { title: 'Penginapan', description: 'Kamar dan rumah untuk menginap singkat atau lama.' },
      { title: 'Ruang', description: 'Ruang rapat, studio, dan tempat acara.' },
      { title: 'Sewakan & Hasilkan', description: 'Daftarkan properti dan kelola pemesanan.' },
    ],
    steps: [
      { title: 'Cari', description: 'Saring berdasarkan lokasi, tanggal, dan jenis.' },
      { title: 'Pesan', description: 'Konfirmasi instan dan bayar dengan aman.' },
      {
        title: 'Check-in',
        description: 'Dapatkan detail tuan rumah dan petunjuk arah di aplikasi.',
      },
    ],
    faqs: [
      {
        question: 'Apakah tuan rumah diverifikasi?',
        answer: 'Tuan rumah menyelesaikan pemeriksaan identitas dan properti sebelum tampil.',
      },
      {
        question: 'Bagaimana tuan rumah dibayar?',
        answer: 'Pembayaran dikirim ke BawaGo Wallet setelah tamu check-in.',
      },
    ],
  },
  wish: {
    tagline: 'Marketplace Permintaan Produk',
    summary:
      'Minta produk yang Anda inginkan dan terhubung dengan orang yang dapat mencari, membeli, dan membawakannya.',
    hero: {
      title: 'Inginkan. Minta. Terima.',
      description:
        'Unggah permintaan produk apa pun dan temukan pembelanja komunitas serta pelancong yang dapat mencarikannya untuk Anda.',
    },
    highlights: [
      'Minta produk apa pun',
      'Pembelanja terverifikasi',
      'Harga disepakati di muka',
      'Serah terima terlacak',
    ],
    offerings: [
      { title: 'Unggah Permintaan', description: 'Jelaskan produk, anggaran, dan lokasi Anda.' },
      { title: 'Terima Penawaran', description: 'Pembelanja dan pelancong mengirim penawaran.' },
      {
        title: 'Hasilkan dari Mencarikan',
        description: 'Penuhi permintaan di rute yang sudah Anda lalui.',
      },
    ],
    steps: [
      { title: 'Buat permintaan', description: 'Unggah produk yang Anda cari.' },
      { title: 'Pilih penawaran', description: 'Bandingkan penawaran dan konfirmasi harga.' },
      { title: 'Terima barangnya', description: 'Lacak barang hingga diserahkan.' },
    ],
    faqs: [
      {
        question: 'Bagaimana pembayaran saya dilindungi?',
        answer:
          'Pembayaran ditahan melalui mitra BawaGo Wallet hingga Anda mengonfirmasi serah terima.',
      },
    ],
  },
  fresh: {
    tagline: 'Hasil Tani Langsung dari Petani',
    summary: 'Beli hasil tani segar langsung dari petani lokal dengan harga adil bagi kedua pihak.',
    hero: {
      title: 'Dari kebun, langsung untuk Anda.',
      description: 'Panen segar dari petani lokal, harga lebih adil, dan lebih sedikit perantara.',
    },
    highlights: ['Langsung dari petani', 'Harga adil', 'Panen segar', 'Pesanan grosir'],
    offerings: [
      { title: 'Hasil Tani Segar', description: 'Sayur, buah, dan bahan pokok dari kebun lokal.' },
      {
        title: 'Etalase Petani',
        description: 'Petani menjual langsung ke rumah tangga dan bisnis.',
      },
      { title: 'Pasokan Grosir', description: 'Restoran dan toko membeli dalam jumlah besar.' },
    ],
    steps: [
      { title: 'Jelajahi panen', description: 'Lihat hasil segar dari kebun di dekat Anda.' },
      { title: 'Pesan', description: 'Beli langsung dari petani.' },
      { title: 'Antar', description: 'Dikirim melalui BawaGo Parcel atau Cargo.' },
    ],
    faqs: [
      {
        question: 'Siapa yang berjualan di BawaGo Fresh?',
        answer:
          'Petani lokal mencantumkan hasil panen secara langsung, dengan lebih sedikit perantara.',
      },
    ],
  },
  help: {
    tagline: 'Penolong & Keahlian Komunitas',
    summary:
      'Sewa penolong terampil terdekat untuk perbaikan, kebersihan, pindahan, dan tugas sehari-hari.',
    hero: {
      title: 'Tangan terampil, tepat di sebelah.',
      description:
        'Pesan penolong komunitas tepercaya untuk layanan rumah, keperluan, dan pekerjaan lepas.',
    },
    highlights: [
      'Penolong terverifikasi',
      'Harga di muka',
      'Rating & ulasan',
      'Hasilkan dari keahlian',
    ],
    offerings: [
      { title: 'Layanan Rumah', description: 'Kebersihan, perbaikan, dan perawatan.' },
      { title: 'Keperluan', description: 'Belanja, antre, dan tugas sehari-hari.' },
      { title: 'Tawarkan Keahlian', description: 'Hasilkan dengan membantu komunitas Anda.' },
    ],
    steps: [
      { title: 'Jelaskan tugas', description: 'Beri tahu apa yang Anda butuhkan dan kapan.' },
      { title: 'Pilih penolong', description: 'Bandingkan rating dan harga.' },
      { title: 'Selesai', description: 'Bayar dengan aman setelah pekerjaan selesai.' },
    ],
    faqs: [
      {
        question: 'Bagaimana penolong diverifikasi?',
        answer:
          'Penolong menyelesaikan pemeriksaan identitas yang proporsional dengan layanan dan pasar.',
      },
    ],
  },
  wallet: {
    tagline: 'Pembayaran Terpadu',
    summary:
      'Satu dompet untuk membayar, menerima pembayaran, dan transfer di semua layanan BawaGo.',
    hero: {
      title: 'Satu dompet untuk semua BawaGo.',
      description:
        'Lihat saldo, isi dana, bayar layanan, terima pembayaran, dan bayar dengan QR melalui mitra berlisensi.',
    },
    highlights: [
      'Berlisensi & aman',
      'Transaksi instan',
      'Beragam metode pembayaran',
      'Pembayaran QR',
    ],
    offerings: [
      { title: 'Bayar', description: 'Bayar layanan BawaGo apa pun dalam satu ketukan.' },
      { title: 'Transfer', description: 'Kirim dana ke teman dan penyedia.' },
      { title: 'Pembayaran QR', description: 'Pindai dan bayar di merchant yang berpartisipasi.' },
    ],
    steps: [
      { title: 'Isi saldo', description: 'Tambah dana melalui mitra lokal.' },
      { title: 'Bayar', description: 'Gunakan saldo di semua layanan.' },
      { title: 'Terima pembayaran', description: 'Terima pendapatan sebagai penyedia.' },
    ],
    faqs: [
      {
        question: 'Siapa yang memproses pembayaran?',
        answer: 'Pembayaran diproses oleh mitra keuangan lokal berlisensi.',
      },
    ],
  },
};
