# Portfolio Afdan Aiman Saputra

React + Vite + Tailwind CSS + Framer Motion + Lucide.

## Menjalankan
```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # hasil di folder dist/
```
Butuh Node.js 18+.

## Mengubah konten (semuanya di `src/data/site.js`)
- **Foto profil**: taruh `profile.jpg` di `public/`, lalu isi `photo: '/profile.jpg'`.
- **CV**: ganti file di `public/` lalu samakan nama di `cv:`. (PDF lebih disarankan untuk recruiter.)
- **Info pribadi / About / Fokus**: `name`, `intro`, `about`, `focus`, `email`, `whatsapp`.
- **Sosial media**: isi URL di `socials`. Yang kosong otomatis tidak ditampilkan.
- **Skill**: edit array `skills` (judul, ikon: Code2/Layout/Server/Database/Wrench, daftar item).
- **Proyek**: tambah/edit/hapus objek di `projects`. `demo`, `source`, `image` boleh kosong
  (tombol disembunyikan). Screenshot: taruh di `public/projects/` lalu isi `image: '/projects/nama.png'`.
- **Timeline**: edit array `timeline`; tambahkan pengalaman organisasi bila ada.
- **Form kontak**: tanpa backend, form membuka aplikasi email (mailto). Agar terkirim langsung,
  daftar di formspree.io dan isi `formEndpoint`.

## Deploy
Vercel / Netlify / GitHub Pages: build command `npm run build`, output `dist`.
