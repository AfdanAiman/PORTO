// ===== SEMUA KONTEN DIEDIT DI SINI =====
// Link/foto yang dikosongkan ('') otomatis disembunyikan, jadi tidak ada tombol mati.
export const site = {
  name: 'Afdan Aiman Saputra',
  role: 'Information Technology Student | Aspiring Software Developer',
  typing: ['Network Engineer', 'Android & Web Developer', 'IT Student at UMY'],
  intro:
    'Mahasiswa S-1 Teknologi Informasi yang senang membangun aplikasi mobile, web, dan sistem berbasis AI, dari rancangan basis data sampai antarmuka yang dipakai langsung oleh pengguna.',
  email: 'afdanaiman06@gmail.com',
  whatsapp: '6285158110356', // format internasional tanpa +
  location: 'Yogyakarta, Indonesia',
  cv: '/CV_Afdan_Aiman_Saputra.docx', // file ada di folder public/
  photo: 'WhatsApp Image 2026-12-06 at 22.29.46.jpeg', // contoh: '/profile.jpg' (taruh file di public/)
  formEndpoint: 'https://formspree.io/f/mqpbkgza', // opsional: URL Formspree, mis. 'https://formspree.io/f/xxxx'
  socials: { github: 'https://github.com/AfdanAiman', linkedin: '', instagram: 'https://www.instagram.com/afdnaiman?hvrq=d3VpdHVhODR0Z2pr&utm_source=ig_contact_invite' }, // isi URL profil Anda
  about: [
    'Saya mahasiswa aktif S-1 Teknologi Informasi di Universitas Muhammadiyah Yogyakarta (Fakultas Teknik), angkatan 2024.',
    'Saya berpengalaman lewat proyek akademik dan mandiri di pengembangan aplikasi Android, pengembangan web, integrasi AI Vision, perancangan basis data relasional (ERD/DFD), serta konfigurasi jaringan komputer.',
    'Saat ini saya mencari kesempatan kerja praktik atau magang untuk mengembangkan kompetensi dan berkontribusi dalam tim.',
  ],
  focus: ['Android (Kotlin & Jetpack Compose)', 'Web Development', 'AI Vision Integration', 'Database Design', 'Computer Networking'],
  skills: [
    { title: 'Programming Languages', icon: 'Code2', items: ['Kotlin', 'JavaScript', 'Python', 'PHP', 'Java', 'C#', 'C++', 'C'] },
    { title: 'Frontend & Mobile UI', icon: 'Layout', items: ['HTML5', 'CSS3', 'Jetpack Compose'] },
    { title: 'Backend', icon: 'Server', items: ['Express.js', 'PHP'] },
    { title: 'Database', icon: 'Database', items: ['MySQL', 'PostgreSQL', 'SQLite'] },
    { title: 'Tools & Technologies', icon: 'Wrench', items: ['Android Studio', 'Git', 'Postman', 'Cisco Packet Tracer', 'Visual Studio', 'Microsoft Excel'] },
  ],
  projects: [
    {
      title: 'BikeSupport-AI Web',
      desc: 'Platform e-commerce toko suku cadang dengan katalog daring, alur pemesanan terpusat, dan fitur berbasis AI agar toko bisa menjangkau pembeli luar kota tanpa bergantung pada marketplace.',
      tags: ['Web', 'E-Commerce', 'AI'],
      image: '', demo: '', source: '',
    },
    {
      title: 'BikeSupport Mobile',
      desc: 'Aplikasi Android (Kotlin) untuk retail suku cadang sepeda dan e-bike: belanja pelanggan, pencarian, checkout, plus modul admin untuk stok, kategori, dan status pesanan.',
      tags: ['Kotlin', 'Android', 'Jetpack Compose'],
      image: '', demo: '', source: '',
    },
    {
      title: 'SaveSmartAI',
      desc: 'Sistem pencatatan keuangan dan tabungan otomatis berbasis AI Vision untuk memindai dan mengklasifikasikan pengeluaran, dengan fitur budgeting dan target tabungan. (Proyek kelompok)',
      tags: ['AI Vision', 'Budgeting'],
      image: '', demo: '', source: '',
    },
    {
      title: 'Tanirent',
      desc: 'Sistem informasi manajemen penyewaan alat pertanian: skema ERD, pencatatan inventaris, penjadwalan sewa, dan riwayat pengembalian. (Proyek kelompok)',
      tags: ['Database', 'ERD', 'Information System'],
      image: '', demo: '', source: '',
    },
    {
      title: 'Simulasi Jaringan Cisco Packet Tracer',
      desc: 'Simulasi topologi jaringan dengan segmentasi VLAN, WLAN, keamanan akses ACL, dan dynamic routing OSPFv2.',
      tags: ['Networking', 'VLAN', 'OSPF', 'ACL'],
      image: '', demo: '', source: '',
    },
  ],
  timeline: [
    { type: 'education', title: 'S-1 Teknologi Informasi', place: 'Universitas Muhammadiyah Yogyakarta, Fakultas Teknik', period: '2024 – Sekarang', desc: 'Mahasiswa aktif.' },
    { type: 'project', title: 'Proyek BikeSupport, SaveSmartAI, dan Tanirent', place: 'Proyek mandiri & kelompok', period: '2026', desc: 'Aplikasi web, mobile, AI Vision, dan sistem informasi berbasis database.' },
    { type: 'project', title: 'Praktikum Jaringan Komputer', place: 'Semester 3–4', period: '2025', desc: 'VLAN, WLAN, ACL, dan OSPFv2 pada Cisco Packet Tracer.' },
    { type: 'project', title: 'Praktikum Dasar Pemrograman & Basis Data', place: 'Semester 1–2', period: '2024 – 2025', desc: 'C++, C#, MySQL, SQL Server, DFD/ERD, serta HTML/CSS/JS responsif.' },
  ],
}
