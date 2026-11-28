import type { PreferencesMessages } from './types';

export const id: PreferencesMessages = {
  palette: {
    trigger: 'Palet tema brand',
    title: 'Palet tema brand',
    custom: 'Kustom',
    hint: 'Klik preset mana pun untuk mengubah warna aksen UI secara dinamis:',
    studio: 'Studio Warna Kustom…',
  },
  studio: {
    title: 'Studio Warna Kustom',
    subtitle: 'Pratinjau dan sesuaikan warna aksen yang menghidupkan setiap layar BawaGo.',
    preview: 'Pratinjau langsung',
    primary: 'Tombol Aksi Utama',
    pill: 'Lencana Aksen',
    lightMode: 'Mode Terang',
    darkMode: 'Mode Gelap',
    scale: 'Skala aksen yang dihasilkan',
    customLabel: 'Pilih warna apa pun',
    hexLabel: 'Kode hex',
    invalidHex: 'Gunakan kode hex yang valid, mis. #0738D9',
    apply: 'Terapkan',
    presetsTitle: 'Preset & kode warna tema pilihan',
    presetsCount: (count) => `${count} palet pilihan`,
    selected: 'Dipilih',
    done: 'Selesai',
    close: 'Tutup studio warna',
  },
  mode: {
    label: 'Tampilan',
    toDark: 'Beralih ke mode gelap',
    toLight: 'Beralih ke mode terang',
    options: { light: 'Terang', dark: 'Gelap', system: 'Otomatis' },
  },
  language: {
    trigger: (name) => `Bahasa: ${name}`,
    title: 'Pilih Bahasa',
    close: 'Tutup menu bahasa',
    footer: 'English & Bahasa Indonesia',
    regions: { en: 'Inggris • Global / UK', id: 'Indonesia • Indonesia' },
  },
};
