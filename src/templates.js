export const templates = [
  {
    id: 'classic',
    slug: 'existing',
    name: 'Existing Template',
    category: 'Klasik & Hangat',
    status: 'Siap Pakai',
    available: true,
    description:
      'Desain cokelat keemasan bernuansa klasik dengan animasi halus, hitung mundur acara, galeri cerita, dan tautan tamu personal.',
    previewImage: '/assets/previews/existing.svg',
    previewPath: '/a4s5/bapak-budi',
    sampleCode: 'a4s5',
    palette: ['#4b3027', '#956c43', '#d0b578', '#fffaf2'],
  },
  {
    id: 'modern-bloom',
    slug: 'modern-bloom',
    name: 'Modern Bloom',
    category: 'Floral Modern',
    status: 'Konsep Baru',
    available: false,
    description:
      'Sentuhan floral kontemporer dengan ruang putih bersih, tipografi editorial lembut, dan aksen sage-blush yang romantis.',
    previewImage: '/assets/previews/modern-bloom.svg',
    previewPath: '/templates/modern-bloom',
    palette: ['#fcfaf6', '#5b755d', '#e9c4c7', '#3a2f2b'],
  },
  {
    id: 'javanese-heritage',
    slug: 'javanese-heritage',
    name: 'Javanese Heritage',
    category: 'Adat Jawa & Wayang',
    status: 'Konsep Baru',
    available: false,
    description:
      'Nuansa sogan gelap berpadu ornamen gunungan wayang dan motif kawung emas yang anggun, sakral, dan berwibawa.',
    previewImage: '/assets/previews/javanese-heritage.svg',
    previewPath: '/templates/javanese-heritage',
    palette: ['#21140c', '#c99b44', '#e8d8b7', '#3a2618'],
  },
];

export const templateCategories = ['Semua', ...templates.map((t) => t.category)];
