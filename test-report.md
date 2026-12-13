# Laporan Uji Coba Web Portofolio — Rafal Rialdi

> **Tanggal Pengujian**: 13 Desember 2026  
> **Target Aplikasi**: `http://localhost:4173/` (`vite preview` dari production build `dist/`)  
> **Stack**: React 19 + TypeScript (`.tsx`) + Vite 6 + Lenis Smooth Scroll  
> **Engine Uji**: Automated Chromium Headless Browser (CDP / `agent-browser`, fallback otomatis karena koneksi MCP Playwright tidak aktif setelah server restart)

---

## 1. Ringkasan Hasil Uji

| Kategori Uji | Status | Catatan |
| :--- | :---: | :--- |
| **TypeScript & Production Build (`tsc -b && vite build`)** | **PASS** | 0 error TypeScript, `dist/` terbangun dalam `5.41s` (`28.66 kB` CSS, `285.00 kB` JS) |
| **Animasi Pembuka (Preloader → Hero Reveal)** | **PASS** | Preloader tampil (4 kluster piksel, Dino, 4 kotak progress, teks scramble), lalu unmount otomatis dan memicu `hero[data-revealed="true"]` |
| **Hero 1-Viewport Desktop (`1440×900`)** | **PASS** | Navbar `80px` + Hero `820px` = tepat `900px` (`calc(100svh - 80px)`), tanpa overflow |
| **Responsif Fluid & Anti-Overflow (6 Viewport)** | **PASS** | `overflowX: false` di semua ukuran: `1440`, `1366`, `1280`, `390`, `360`, `320` |
| **Urutan Mobile (`≤1023px`)** | **PASS** | `copyAboveVisual: true` di `390px`, `360px`, `320px` (Judul → Deskripsi → Tombol → Foto) |
| **Navbar 1-Page Smooth Scroll** | **PASS** | 6 link anchor (`#about`, `#skills`, `#projects`, `#timeline`, `#certificates`, `#contact`) aktif; klik `#contact` menggulir ke `scrollY: 4745` |
| **Toggle Animasi (`ANIMASI NYALA / MATI`)** | **PASS** | Klik 1 mengubah `data-motion="on"` → `"off"`, klik 2 kembali ke `"on"` |
| **Interaksi Tab Peran & Modal Sertifikat** | **PASS** | Klik peran ke-2 mengubah frame ke `STACK & TOOLS · BACKEND DEVELOPER`; klik sertifikat `02` membuka modal dengan gambar `cert-sololearn-js.jpg` termuat & dapat ditutup |
| **Link Kontak & Project (Clickable)** | **PASS** | Seluruh 5 tombol kontak & 7 link GitHub project valid dan dapat ditekan |
| **Muat Gambar & Console Error** | **PASS** | 4/4 foto utama termuat (`naturalWidth > 0`), **0 error console / uncaught exception** |

---

## 2. Detail Pengujian Viewport & Standar Fluid (`section.md`)

| Viewport | `innerWidth` | `scrollWidth` | Horizontal Overflow | Urutan Mobile (Teks di Atas Foto) | Status |
| :--- | :---: | :---: | :---: | :---: | :---: |
| Desktop `1440×900` | `1440` | `1440` | Tidak (`false`) | 2 Kolom (Desktop) | **PASS** |
| Desktop `1366×768` | `1366` | `1366` | Tidak (`false`) | 2 Kolom (Desktop) | **PASS** |
| Desktop Pendek `1280×720` | `1280` | `1280` | Tidak (`false`) | 2 Kolom (Desktop) | **PASS** |
| Mobile `390×844` | `390` | `390` | Tidak (`false`) | Ya (`true`) | **PASS** |
| Mobile `360×800` | `360` | `360` | Tidak (`false`) | Ya (`true`) | **PASS** |
| Mobile Kecil `320×640` | `320` | `320` | Tidak (`false`) | Ya (`true`) | **PASS** |

---

## 3. Verifikasi Link Kontak & Akun Sosial Media (`#contact`)

Seluruh tombol pada bagian Kontak telah diverifikasi sebagai elemen `<a>` aktif dengan `href` yang sesuai:

| Tombol | URL Tujuan (`href`) | Target | Status |
| :--- | :--- | :---: | :---: |
| **WhatsApp** | `https://wa.me/62895603172431` | `_blank` | **PASS** |
| **Email** | `mailto:rafalrialdi71@gmail.com` | default | **PASS** |
| **GitHub** | `https://github.com/rafalrialdi` | `_blank` | **PASS** |
| **Instagram** | `https://instagram.com/rafalsxc` | `_blank` | **PASS** |
| **TikTok** | `https://www.tiktok.com/@plumbls` | `_blank` | **PASS** |

---

## 4. Verifikasi Link GitHub Project (`#projects`) & Sertifikat (`#certificates`)

- **7 Project Cards** (`AbsensiQR`, `TYPOKU`, `E-Librarya`, `Jelajah Tangsel`, `Lapor Depok`, `Toko Bunga Online`, `Course Bahasa Pemrograman`): seluruh tautan GitHub terverifikasi aktif dengan `target="_blank"`.
- **5 Baris Sertifikat** (sesuai pembaruan terakhir di `portfolio-rafal.figcraft`): `01` SQL HackerRank, `02` JavaScript Intermediate Sololearn (dengan preview gambar di modal), `03` Figma MySkill, `04` RevoU Coding Camp, dan `05` Website Development: Front End MySkill.

---

## 5. Verifikasi Aset Gambar

| File Aset | `complete` | `naturalWidth` | Lokasi Tampil | Status |
| :--- | :---: | :---: | :--- | :---: |
| `/assets/pemateri-mts.jpg` | `true` | `828px` | Hero Section | **PASS** |
| `/assets/elibrarya-handover.jpg` | `true` | `576px` | CH 01 Tentang | **PASS** |
| `/assets/demo-elibrarya.jpg` | `true` | `576px` | CH 03 Project (Level 03) | **PASS** |
| `/assets/rafal-portrait.jpg` | `true` | `767px` | CH 05 Kontak (sesuai edit FigCraft) | **PASS** |
| `/assets/cert-sololearn-js.jpg` | `true` | `> 0` | Modal Preview Sertifikat `02` | **PASS** |

---

## 6. Kesimpulan
Website portofolio React TypeScript (`.tsx`) Rafal Rialdi telah sesuai dengan desain terbaru di `portfolio-rafal.figcraft`, menerapkan seluruh animasi dari `design.md`, memenuhi standar responsif fluid (`clamp()`, 1-viewport hero desktop, urutan mobile natural, 0 horizontal overflow hingga `320px`), dan seluruh tombol kontak serta project dapat ditekan menuju akun Anda tanpa error console.
