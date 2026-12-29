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
    status: 'Siap Pakai',
    available: true,
    description:
      'Konsep botanical ivory-sage dengan ilustrasi mawar putih, lily, eucalyptus, animasi kelopak lembut, dan sentuhan soft gold.',
    previewImage: '/assets/previews/modern-bloom.svg',
    previewPath: '/mb27/bapak-budi',
    sampleCode: 'mb27',
    palette: ['#faf7f2', '#ffffff', '#6e8572', '#c8a96e'],
  },
  {
    id: 'javanese-heritage',
    slug: 'javanese-heritage',
    name: 'Javanese Heritage',
    category: 'Adat Jawa & Wayang',
    status: 'Siap Pakai',
    available: true,
    description:
      'Nuansa sogan dan maroon keraton berpadu gunungan wayang, ukiran gebyok, batik kawung-parang, dan untaian melati emas yang berwibawa.',
    previewImage: '/assets/previews/javanese-forest-scene.svg',
    previewPath: '/jh27/bapak-budi',
    sampleCode: 'jh27',
    palette: ['#23140d', '#4d191b', '#c59b43', '#faf4e8'],
  },
];

export const templateCategories = ['Semua', ...templates.map((t) => t.category)];
