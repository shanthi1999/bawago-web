import type { AuthMessages } from './types';

export const id: AuthMessages = {
  seoTitle: 'Masuk',
  seoDescription:
    'Masuk ke BawaGo dengan nomor ponsel Anda. Satu akun tepercaya untuk perjalanan, paket, berbagi bagasi, masakan rumahan, hasil panen segar, penginapan, dan pembayaran SafeVault.',
  page: {
    back: 'Kembali ke Beranda',
    heading: 'Orang Punya Kapasitas. Orang Punya Kebutuhan. BawaGo Menghubungkan Keduanya.',
    description:
      'Satu akun tepercaya memberi Anda akses mulus ke perjalanan, paket, berbagi bagasi, masakan rumahan, hasil panen segar, penginapan, dan pembayaran SafeVault.',
    servicesLabel: 'Satu akun, semua layanan',
  },
  step: 'Langkah {current} dari {total}',
  secure: 'Autentikasi terenkripsi 256-bit yang aman',
  modes: {
    login: {
      badge: 'Masuk',
      title: 'Masuk ke BawaGo',
      subtitle: 'Masukkan nomor ponsel Anda untuk menerima OTP verifikasi.',
      submit: 'Minta OTP Masuk',
    },
    reactivate: {
      badge: 'Aktifkan',
      title: 'Aktifkan Kembali Akun Anda',
      subtitle:
        'Masukkan nomor ponsel yang terhubung dengan akun Anda untuk menerima OTP verifikasi.',
      submit: 'Minta OTP Aktivasi',
    },
  },
  switchMode: {
    login: { prompt: 'Akun dinonaktifkan atau tidak aktif?', action: 'Aktifkan kembali akun' },
    reactivate: { prompt: 'Akun sudah aktif?', action: 'Kembali ke halaman masuk' },
  },
  phone: {
    label: 'Nomor Ponsel',
    placeholder: 'Masukkan nomor ponsel',
    countryCode: 'Kode negara',
    noCountryCode: 'Tanpa kode negara',
    tenDigit: '10 digit',
    required: 'Masukkan nomor ponsel Anda.',
    invalid: 'Masukkan nomor ponsel yang valid ({digits} digit).',
  },
  otp: {
    title: 'Masukkan Kode Verifikasi',
    subtitle: 'Kami mengirim OTP 6 digit ke {phone}.',
    label: 'Kode verifikasi',
    incomplete: 'Masukkan kode 6 digit.',
    submit: 'Verifikasi & Lanjutkan',
    resend: 'Kirim ulang OTP',
    resendIn: 'Kirim ulang OTP dalam {seconds} dtk',
    changeNumber: 'Ganti nomor',
  },
  done: {
    badge: 'Terverifikasi',
    title: 'Anda Terverifikasi',
    text: 'Nomor ponsel {phone} sudah terverifikasi. Unduh aplikasi BawaGo untuk mulai memesan, atau kembali ke beranda.',
    home: 'Kembali ke Beranda',
  },
  errors: {
    generic: 'Terjadi kesalahan. Silakan coba lagi.',
    invalidCode: 'Kode salah atau sudah kedaluwarsa. Silakan coba lagi.',
  },
};
