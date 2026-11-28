import type { SupportMessages } from './types';

export const id: SupportMessages = {
  eyebrow: 'Layanan pelanggan global 24/7',
  title: 'Masih butuh bantuan?',
  description: 'Dukungan yang cepat dan ramah selalu siap di semua saluran.',
  hours: 'Senin - Minggu (09:00 - 18:00)',
  phone: { tag: 'Saluran langsung', title: 'Telepon langsung', call: 'Hubungi hotline' },
  email: {
    tag: 'Email & web',
    title: 'Email & situs web',
    meta: 'Dukungan & pertanyaan digital 24/7',
    send: 'Kirim email',
    visit: 'Kunjungi web',
  },
  chat: {
    tag: 'AI & agen langsung',
    title: 'Chat dengan CS',
    text: 'CLEO & BawaBot, asisten virtual kami yang ramah, siap membantu 24/7.',
    live: 'Respons instan tersedia',
    start: 'Mulai chat',
  },
  complaint: {
    eyebrow: 'Layanan pengaduan konsumen',
    badge: 'Direktorat resmi',
    regulator:
      'Direktorat Jenderal Perlindungan Konsumen dan Tertib Niaga, Kementerian Perdagangan Republik Indonesia.',
    office: 'Alamat kantor',
  },
  chatbot: {
    dialog: 'Chat BawaBot',
    online: 'Online 24/7',
    greeting: 'Halo! Saya CLEO. Ada yang bisa saya bantu dengan BawaGo hari ini?',
    quickReplies: [
      'Lacak perjalanan saya',
      'Status pengiriman paket',
      'Bantuan isi saldo dompet',
      'Menjadi penyedia',
    ],
    human: 'Ingin bicara dengan manusia? Hubungi',
    open: 'Chat dengan CLEO',
    close: 'Tutup chat',
  },
};
