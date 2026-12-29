import {FacilityItem, GalleryItem, ProgramItem, StatItem, TestimonialItem} from '../types';

export const ABOUT_STATS: StatItem[] = [
  {target: 150, label: 'Santri Aktif', suffix: '+'},
  {target: 21, label: 'Pengajar', suffix: '+'},
  {target: 9, label: 'Tahun Berdiri', suffix: '+'},
];

export const HOME_PROGRAMS: ProgramItem[] = [
  {
    title: "Tahfidz Al-Qur'an",
    description:
      "Program hafalan Al-Qur'an dengan metode tartil dan mutqin, dilengkapi bimbingan tajwid dan makhraj yang benar.",
    icon: '📖',
    screen: 'Program',
    anchor: 'tahfidz',
  },
  {
    title: 'Kitab Kuning',
    description:
      'Studi kitab-kitab klasik seperti Fathul Qorib, Taqrib, dan Alfiyah Ibnu Malik dengan sanad yang sahih.',
    icon: '📚',
    screen: 'Program',
    anchor: 'kitab',
  },
  {
    title: 'Bahasa Asing',
    description:
      'Program intensif bahasa Arab dan Inggris untuk mempersiapkan santri berkomunikasi global.',
    icon: '🌐',
    screen: 'Program',
    anchor: 'bahasa',
  },
  {
    title: 'Leadership',
    description:
      'Pelatihan kepemimpinan Islami, manajemen organisasi, dan public speaking untuk melahirkan pemimpin masa depan.',
    icon: '🤝',
    screen: 'Program',
    anchor: 'leadership',
  },
  {
    title: 'Akhlak & Character',
    description:
      'Pembentukan akhlak mulia melalui pembiasaan adab, shalat berjamaah, dan kegiatan sosial kemasyarakatan.',
    icon: '💚',
    screen: 'Program',
    anchor: 'akhlak',
  },
  {
    title: 'Pramuka',
    description:
      'Pembelajaran bertahan hidup, cara berorganisasi, dan peduli lingkungan melalui kegiatan kepramukaan.',
    icon: '⛺',
    screen: 'Program',
    anchor: 'pramuka',
  },
];

export const HOME_ACHIEVEMENTS: ProgramItem[] = [
  {
    title: 'Juara Kitab Se-Sumatera Barat',
    description:
      'Santri kami berhasil meraih Juara 1 dalam Kejuaraan kitab se-Sumatera Barat.',
    icon: '🏆',
    screen: 'Prestasi',
  },
  {
    title: 'Hafiz Indonesia 2026',
    description:
      'Juara 1 nilai tertinggi dalam kompetisi hafalan Quran terbesar di Indonesia yang disiarkan di RCTI.',
    icon: '🥇',
    screen: 'Prestasi',
  },
  {
    title: 'Medali Emas OSPN',
    description:
      'Medali Emas dalam kategori Bahasa Inggris pada ajang Olimpiade Sains Pancasila Nasional.',
    icon: '🎖️',
    screen: 'Prestasi',
  },
  {
    title: 'Pidato Bahasa Arab',
    description:
      'Juara 3 dalam lomba pidato bahasa Arab tingkat nasional yang diadakan oleh Universitas Sebelas Maret.',
    icon: '🎤',
    screen: 'Prestasi',
  },
];

export const FACILITIES: FacilityItem[] = [
  {
    title: 'Perpustakaan',
    description: 'Koleksi buku dan akses digital untuk mendukung pembelajaran',
    image: require('../assets/images/fasilitas/perpustakaan.jpg'),
  },
  {
    title: 'Asrama Nyaman',
    description: 'Kamar dengan fasilitas lengkap untuk kenyamanan santri',
    image: require('../assets/images/fasilitas/asrama.jpg'),
  },
  {
    title: 'Lab Komputer',
    description: 'Unit PC dengan koneksi internet untuk pembelajaran teknologi',
    image: require('../assets/images/fasilitas/lab-komputer.jpg'),
  },
  {
    title: 'Masjid/Mushalla',
    description: 'Tempat ibadah dan kajian untuk seluruh santri',
    image: require('../assets/images/fasilitas/masjid.jpg'),
  },
  {
    title: 'Lapangan Olahraga',
    description: 'Futsal, basket, dan area fitness untuk kegiatan olahraga',
    image: require('../assets/images/fasilitas/lapangan.jpg'),
  },
  {
    title: 'Kantin Sehat',
    description: 'Menu bergizi dengan standar kebersihan tinggi',
    image: require('../assets/images/fasilitas/kantin.jpg'),
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    text: 'Ada banyak tempat untuk belajar, tetapi di Darut Thalib saya diajarkan dengan hati. Kesabaran dan ketulusan para guru dalam mendidik adalah energi yang membuat saya terus melangkah.',
    name: 'Muhammad Ilham',
    role: 'Mahasiswa Al-Azhar, Kairo',
    image: require('../assets/images/ilham.jpeg'),
  },
  {
    text: 'Menjadi bagian dari pondok pesantren Darut Thalib adalah fase hidup yang paling membentuk diri saya. Pesantren ini mengajarkan kitab, hafalan, mental kepemimpinan, dan ukhuwah yang kuat.',
    name: 'Elsa Mutiara',
    role: 'Mahasiswi UIN Bengkulu',
    image: require('../assets/images/pp.png'),
  },
  {
    text: 'Saya masuk ke Pesantren Darut Thalib sebagai remaja yang manja, namun keluar sebagai alumni yang siap mengabdi. Pesantren ini mengajarkan kesederhanaan, perjuangan, dan menjaga lisan serta hati.',
    name: 'Wafir Mustafa',
    role: 'Alumni Darut Thalib',
    image: require('../assets/images/pp.png'),
  },
];

export const HOME_GALLERY: GalleryItem[] = [
  {image: require('../assets/images/galeri/kegiatan-1.jpg'), alt: "Kegiatan Kajian Al-Qur'an"},
  {image: require('../assets/images/galeri/kegiatan-2.jpg'), alt: 'Kegiatan Belajar Santri'},
  {image: require('../assets/images/galeri/kegiatan-3.jpg'), alt: 'Koleksi Buku Pondok'},
  {image: require('../assets/images/galeri/kegiatan-4.jpg'), alt: 'Suasana Kelas Kitab'},
  {image: require('../assets/images/galeri/kegiatan-5.jpg'), alt: 'Pembelajaran di Kelas'},
];
