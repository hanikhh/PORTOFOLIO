# Portofolio Hanik Hatul Halimah

Website portofolio pribadi Hanik Hatul Halimah, lulusan Teknik Informatika yang
tertarik pada UI/UX design, pengelolaan data, administrasi, dan ERP Odoo.
Tampilannya mengangkat tema bunga daisy dan bunga matahari dengan nuansa hangat.

## Fitur

- Ringkasan profil, keahlian, dan informasi kontak.
- Showcase proyek, pengalaman, dan riwayat pendidikan.
- Galeri sertifikat dan dokumen dengan pratinjau PDF.
- Tata letak responsif untuk desktop dan perangkat seluler.
- Animasi dan elemen interaktif pada halaman portofolio.

## Teknologi

- React 19 dan TypeScript
- TanStack Start dan TanStack Router
- Vite
- Tailwind CSS 4
- Lucide React

## Menjalankan secara lokal

Pastikan Node.js dan npm sudah terpasang, lalu jalankan:

```bash
git clone https://github.com/handummy/Portoaistudio.git
cd Portoaistudio
npm ci
npm run dev
```

Server pengembangan berjalan di `http://localhost:3000`.

## Perintah yang tersedia

| Perintah | Keterangan |
| --- | --- |
| `npm run dev` | Menjalankan server pengembangan |
| `npm run build` | Membuat build produksi |
| `npm run preview` | Menjalankan pratinjau build |
| `npm run lint` | Menjalankan ESLint |

## Memperbarui konten

- Data profil, proyek, pendidikan, pengalaman, dan dokumen berada di
  `src/data/portfolioData.ts`.
- Komponen halaman portofolio berada di `src/components/portfolio/`, dengan
  section halaman di `src/components/portfolio/sections/`.
- Gambar yang diimpor oleh aplikasi berada di `src/assets/`.
- Berkas statis tiap bagian berada di `public/assets/sections/<bagian>/`, dengan
  dokumen dan pratinjau pada subfolder sesuai jenisnya.
- Aset proyek dikelompokkan langsung berdasarkan slug proyek di
  `public/assets/sections/projects/<nama-proyek>/`.

Semua berkas di `public/` dapat diakses melalui URL dan ikut dipublikasikan saat
deployment. Pastikan hanya berkas yang memang boleh dibagikan secara publik yang
disimpan di sana; jangan masukkan dokumen internal atau data klien.
