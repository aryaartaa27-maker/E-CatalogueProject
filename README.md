# E-Catalogue — Peralatan Pendidikan Otomotif

Situs katalog statis untuk memperkenalkan tim dan menampilkan trainer serta peralatan praktik otomotif untuk kebutuhan pendidikan. Nama tim, produk, gambar, dan informasi kontak saat ini belum final; isi placeholder harus diganti dengan informasi yang telah dikonfirmasi.

## Teknologi

- [Astro](https://astro.build/) untuk membuat halaman statis.
- [Tailwind CSS 4](https://tailwindcss.com/) melalui plugin Vite `@tailwindcss/vite`.
- [Wrangler](https://developers.cloudflare.com/workers/wrangler/) untuk menjalankan pratinjau dan menerbitkan aset statis ke Cloudflare Workers.

Tidak ada backend atau database. Konten produk akan dikelola sebagai Markdown lokal di VS Code.

## Kebutuhan awal

Pasang Node.js 22.23.4 atau lebih baru dan Git. Git belum tersedia di terminal saat proyek ini disiapkan; pasang Git for Windows agar dapat mengelola riwayat perubahan dan menghubungkan proyek dengan GitHub.

## Menjalankan proyek

Di terminal VS Code, dari folder proyek:

```powershell
npm install
npm run dev
```

`npm install` memasang paket yang tercatat dalam `package.json`. `npm run dev` menjalankan server pengembangan Astro; buka alamat lokal yang ditampilkan di terminal.

Untuk memeriksa hasil produksi:

```powershell
npm run build
npm run preview
```

Build statis disimpan di `dist/`. `npm run preview` menjalankan pratinjau lokal menggunakan Wrangler setelah build tersedia.

## Struktur awal

```text
public/
  images/
    general/
    products/
src/
  components/
  content/
    products/
  data/
  layouts/
  pages/
    produk/
  styles/
.github/
  copilot-instructions.md
astro.config.mjs
package.json
wrangler.jsonc
```

Beranda menampilkan profil VocaSim, visi tim, serta ringkasan Produk dan Kontak dengan tautan ke halaman khusus `/produk/` dan `/kontak/`. Foto utama Beranda diatur terpisah melalui `homepageImage` di `src/data/site.ts`; foto kartu Produk pilihan dan halaman katalog diatur dalam entri produknya di `src/content/products/motor-starter-trainer.md`. Konfigurasi nama tim, visi, deskripsi situs, dan detail kontak juga berada di `src/data/site.ts`. Detail kontak yang belum tersedia tidak ditampilkan. Kategori belum ditambahkan karena desain trainer dan pengelompokannya masih dalam tahap penentuan.

## Mengelola kartu produk

Kartu di halaman Produk dibuat otomatis dari berkas Markdown di `src/content/products/`. Dialog detail membaca `learningObjectives`, `learningApplications`, dan `specifications` dari berkas produk yang sama. Setiap produk memiliki berkas Markdown dan gambar dengan nama file yang mudah dikenali di `public/images/products/`. Untuk menambah produk, buat berkas Markdown baru dan isi nama, ringkasan, gambar, teks alternatif, detail pembelajaran, spesifikasi, serta urutannya. `imageAlt` berisi deskripsi singkat gambar untuk aksesibilitas.

`src/content/Product Detailed.txt` adalah catatan sumber dan tidak dibaca otomatis oleh situs. Data yang ditampilkan disimpan pada berkas Markdown masing-masing produk, sehingga ubah berkas Markdown tersebut jika ingin memperbarui dialog.

Contoh frontmatter:

```yaml
---
title: "Nama produk"
summary: "Ringkasan fungsi dan penggunaan produk."
image: "/images/products/nama-produk.png"
imageAlt: "Desain Nama Produk"
learningObjectives:
  - "Tujuan pembelajaran pertama."
learningApplications:
  - "Contoh penggunaan produk."
specifications:
  - "Informasi spesifikasi yang telah dikonfirmasi."
order: 7
placeholder: false
---
```

Jangan isi spesifikasi atau klaim yang belum dikonfirmasi. Tidak perlu mengubah komponen kartu atau halaman katalog untuk memperbarui konten; produk diurutkan menggunakan `order`.

## Menjalankan dan menerbitkan ke Cloudflare

Konfigurasi Wrangler menggunakan `dist/` sebagai folder aset statis. Tidak diperlukan adapter Cloudflare karena proyek ini menghasilkan seluruh halaman saat build.

Untuk menerbitkan dari terminal setelah akun Cloudflare siap:

```powershell
npm run deploy
```

Perintah tersebut membangun situs lalu menjalankan `wrangler deploy`. Saat pertama kali, Wrangler dapat meminta proses autentikasi Cloudflare. Jangan jalankan deploy sebelum build berhasil diperiksa.

Untuk alur GitHub → Cloudflare Workers Builds:

1. Dorong proyek ke repositori GitHub.
2. Buat Worker dari dashboard Cloudflare dan hubungkan repositori tersebut.
3. Gunakan perintah build `npm run build` dan folder keluaran `dist`.
4. Sesuaikan perintah deploy dengan konfigurasi Cloudflare yang ditampilkan untuk Worker.

Nama akun, pengaturan repositori, dan detail deployment baru dapat ditetapkan saat akun Cloudflare dan repositori tersedia.

## Perencanaan pemeliharaan konten

Nama, ringkasan, gambar, dan urutan produk dikelola dalam berkas Markdown di `src/content/products/`. Foto lokal disimpan di `public/images/products/`. Nama merek dan informasi kontak situs berada di `src/data/site.ts`; kategori baru dapat ditambahkan setelah pengelompokan trainer ditetapkan.
