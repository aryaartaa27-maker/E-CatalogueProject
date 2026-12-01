# Panduan Proyek E-Catalogue

## Tujuan
Situs katalog statis berbahasa Indonesia untuk menampilkan trainer dan peralatan pendidikan otomotif. Informasi merek, produk, gambar, dan kontak masih berupa placeholder sampai data nyata diberikan.

## Teknologi dan batasan
- Gunakan Astro dengan output statis.
- Gunakan Tailwind CSS 4 melalui plugin `@tailwindcss/vite`.
- Gunakan Astro Content Collections untuk data produk Markdown.
- Gunakan HTML semantik dan JavaScript biasa hanya jika interaksi membutuhkannya.
- Jangan menambahkan React, framework UI lain, backend, database, autentikasi, CMS, pembayaran, atau keranjang belanja.
- Sebelum menambah dependensi, jelaskan alasan dan pastikan kebutuhan tidak dapat dipenuhi dengan alat yang sudah ada.
- Jangan pernah mengarang klaim perusahaan, spesifikasi produk, kemitraan, sertifikasi, foto produk, atau informasi kontak.

## Desain
- Gaya modern edukasi teknologi: profesional, bersih, ringan, dan berfokus pada produk.
- Palet: navy `#15324B`, biru `#235B84`, biru sekunder `#4E86B6`, biru muda `#EAF2F8`, off-white `#F5F8FA`, teks `#182A39` dan `#66798A`, border `#DDE6ED`.
- Gunakan Plus Jakarta Sans dengan fallback sans-serif.
- Utamakan latar putih/off-white, spasi lega, fokus keyboard yang terlihat, responsivitas mobile-first, dan animasi minimal yang menghormati `prefers-reduced-motion`.
- Semua konten yang terlihat oleh pengunjung harus menggunakan Bahasa Indonesia yang alami dan profesional.

## Pola struktur dan konten
- Komponen bersama diletakkan di `src/components/`, tata letak di `src/layouts/`, halaman di `src/pages/`, konfigurasi merek/kontak/kategori di `src/data/`, dan CSS global di `src/styles/`.
- Branding dan kontak situs dikelola di `src/data/site.ts`. Tambahkan konfigurasi kategori hanya setelah kategori trainer ditetapkan.
- Setiap halaman memakai `src/layouts/BaseLayout.astro` untuk metadata dan stylesheet global.
- Produk disimpan sebagai berkas Markdown di `src/content/products/`; template halaman dan kartu membaca data dari koleksi, bukan menanamkan data produk.
- Data produk memakai `title`, `summary`, `image` dan `imageAlt` opsional, `learningObjectives`, `learningApplications`, `specifications`, `order`, dan `placeholder`; validasi koleksi berada di `src/content.config.ts`.
- Gambar lokal disimpan di `public/images/`. Gunakan placeholder yang jelas bila foto produk belum tersedia; jangan menautkan foto acak dari internet.
- Detail spesifikasi yang kosong tidak ditampilkan. Tautan WhatsApp/email hanya aktif bila nilainya telah dikonfigurasi.
- Hindari duplikasi markup dan jangan mengubah arsitektur tanpa kebutuhan yang jelas.

## Validasi dan penerapan
- Jalankan `npm run dev` untuk pengembangan dan `npm run build` sebelum penerapan.
- Situs diterbitkan sebagai aset statis ke Cloudflare Workers melalui `wrangler.jsonc`; tidak memerlukan adapter SSR.
- Jangan menyatakan situs telah diterapkan sebelum penerapan benar-benar berhasil.
