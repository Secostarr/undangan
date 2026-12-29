const sharedInvitation = {
  template: 'classic',
  title: 'Tasyakuran & Khitanan',
  eventDate: '2027-01-25T09:00:00+07:00',
  eventDateLabel: 'Senin, 25 Januari 2027',
  parents: {
    father: 'Frengky Kiswantoro, S.Pd',
    mother: 'Yuni Tri Andari, S.Keb., Bdn.',
  },
  children: {
    circumcision: {
      name: 'Erlangga Farel Davian',
      shortName: 'Farel',
      portrait: '/assets/farel.jpg',
    },
    birth: {
      name: 'Alvaro Fathan Davian',
      shortName: 'Fathan',
      birthDate: '14 Desember 2026',
      portrait: '/assets/fathan.jpg',
    },
  },
  events: [
    { title: 'Khitanan', child: 'circumcision', time: '09.00 WIB – selesai', place: 'Dusun VII, Boyolali', address: 'Desa Hargomulyo', mapUrl: 'https://maps.google.com/?q=Dusun+VII+Boyolali+Desa+Hargomulyo' },
    { title: 'Tasyakuran Kelahiran', child: 'birth', time: '11.00 WIB – selesai', place: 'Dusun VII, Boyolali', address: 'Desa Hargomulyo', mapUrl: 'https://maps.google.com/?q=Dusun+VII+Boyolali+Desa+Hargomulyo' },
  ],
  banks: [
    { name: 'Bank BCA', number: 'Isi nomor rekening' },
    { name: 'Bank Mandiri', number: 'Isi nomor rekening' },
  ],
  verse: {
    reference: 'QS. Ibrahim: 7',
    arabic: 'لَئِنْ شَكَرْتُمْ لَأَزِيدَنَّكُمْ',
    translation: '“Sesungguhnya jika kamu bersyukur, niscaya Aku akan menambah (nikmat) kepadamu.”',
  },
  gallery: [
    { src: '/assets/hero.jpg', alt: 'Momen kebersamaan keluarga', caption: 'Kebahagiaan Keluarga' },
    { src: '/assets/farel.jpg', alt: 'Erlangga Farel Davian', caption: 'Erlangga Farel Davian' },
    { src: '/assets/fathan.jpg', alt: 'Alvaro Fathan Davian', caption: 'Alvaro Fathan Davian' },
    { src: '/assets/story.jpg', alt: 'Kenangan penuh syukur', caption: 'Langkah Penuh Doa' },
  ],
  rsvp: {
    enabled: true,
    note: 'Konfirmasi kehadiran Anda membantu kami menyiapkan penyambutan terbaik.',
  },
  closing: {
    heading: 'Merupakan Kehormatan Bagi Kami',
    message: 'Atas kehadiran serta doa restu Bapak/Ibu/Saudara/i, kami mengucapkan terima kasih yang sebesar-besarnya. Semoga keberkahan senantiasa menyertai kita semua.',
  },
};

const records = [
  { code: 'a4s5', invitation: sharedInvitation },
  // Example second code; replace its invitation data when a different event is supplied.
  { code: 'b7k2', invitation: sharedInvitation },
  {
    code: 'mb27',
    invitation: {
      ...sharedInvitation,
      template: 'modern-bloom',
    },
  },
  {
    code: 'jh27',
    invitation: {
      ...sharedInvitation,
      template: 'javanese-heritage',
    },
  },
];

const registry = Object.create(null);
for (const { code, invitation } of records) {
  if (!/^[A-Za-z0-9]{4}$/.test(code)) throw new Error(`Invalid invitation code: ${code}`);
  const key = code.toLowerCase();
  if (Object.hasOwn(registry, key)) throw new Error(`Duplicate invitation code: ${key}`);
  registry[key] = invitation;
}

export const invitations = registry;
export const legacyInvitation = sharedInvitation;
