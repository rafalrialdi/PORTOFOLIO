# Design System, Tipografi & Sistem Animasi — GDGoC IPB University

> **Referensi URL**: `https://www.gdgocipb.com/`
> **Stack Terdeteksi**: Next.js (CSS Modules + Global CSS), Lenis Smooth Scroll (`html.lenis`), 3 `<canvas>` interaktif/3D voxel, SVG pixel-art & ilustrasi, CSS Custom Properties + Native CSS `@keyframes` & Web Animations API.

---

## 1. Identitas & Bentuk Desain (Design Language & Visual Shapes)

Website menggunakan arah estetika **Retro Pixel-Art / Voxel-3D / Neo-Brutalist Pixel-Border** di atas kanvas kertas hangat (*warm cream paper*) dengan palet warna khas Google Developer Group.

### 1.1 Palet Warna & CSS Variables (`:root`)

| Token CSS | Nilai Hex / RGB | Fungsi Utama |
| :--- | :--- | :--- |
| `--paper` | `#faf9f2` (`rgb(250, 249, 242)`) | Latar belakang utama halaman & surface kartu |
| `--ink` | `#172d43` (`rgb(23, 45, 67)`) | Teks utama, border, & hard offset shadow |
| `--muted` | `#596775` (`rgb(89, 103, 117)`) | Teks sekunder, deskripsi chapter (`.chapter-lead`) |
| `--line` | `#d9dfd7` | Garis pemisah halus / divider |
| `--blue` | `#2464e8` (`rgb(36, 100, 232)`) | Aksen utama, tombol CTA, slab biru, shadow frame |
| `--google-blue` | `#4285f4` | Biru brand Google |
| `--red` | `#ea4335` (`rgb(234, 67, 53)`) | Slab merah, garis `HARI INI`, aksen Misi 03 / Level 03 |
| `--green` | `#34a853` (`rgb(52, 168, 83)`) | Slab hijau, bar timeline aktif, aksen Misi 02 / Level 02 |
| `--yellow` | `#fbbc05` (`rgb(251, 188, 5)`) | Marquee ticker bar, slab kuning, badge `↓ PILIH` & `BERLANGSUNG` |
| Surface Cream | `#f4efd9` (`rgb(244, 239, 217)`) | Latar frame ilustrasi (`.story-frame`, Dino diorama) |
| Body Text Alt | `#32495b` (`rgb(50, 73, 91)`) | Paragraf deskripsi hero (`.hero-description`) |
| Road Fill | `#c9cfd2` (`rgb(201, 207, 210)`) | Warna aspal jalan piksel (`.road`) |
| Paper Grid | `linear-gradient(#172d430e 1px, transparent 1px), linear-gradient(90deg, #172d430e 1px, transparent 1px)` | Pola grid kertas tipis pada background |

Variabel layout global:
- `--gutter: 22px`
- `--league-header: 56px`

---

### 1.2 Bentuk Visual, Border & Surface Effects

1. **Zero Border Radius (`0px`)**: Seluruh elemen (tombol, kartu, badge, input, modal, kotak huruf) menggunakan sudut siku tajam `border-radius: 0px` untuk menjaga kesan piksel/retro yang konsisten.
2. **Hard Offset Pixel Shadows (Tanpa Blur)**:
   - Kecil: `2px 2px 0 var(--ink)` (`.hero-scroll`, badge kecil)
   - Sedang: `3px 3px 0 var(--ink)` (`.nav-cta`, `.dino-speech`, `.osd-chip`)
   - Tombol CTA: `4px 4px 0 var(--ink)` (`.button`)
   - Kartu Level / Timeline: `5px 5px 0 var(--ink)` (`.level`)
   - Slab Heading: `max(3px, 0.11em) max(3px, 0.11em) 0 var(--ink)` (≈ `6.97px` di Hero, `5.7px` di Chapter)
   - Story Frame: `10px 10px 0 var(--accent)` (`.story-frame`, berwarna `--blue` / `--green` / `--red`)
3. **Tilted Color Slabs (`.slab`)**:
   - Baris kata kunci pada judul utama dibungkus dalam blok warna solid (`--blue`, `--red`, `--green`, `--yellow`) dengan `border: max(2px, 0.055em) solid #ffffff`, shadow solid `--ink`, dan kemiringan bergantian (`--tilt: -2deg` / `-1.5deg` / `1.5deg`).
   - Khusus varian `data-color="yellow"`, teks berubah menjadi `--ink` (`#172d43`) tanpa `text-shadow`.
4. **Winding Pixel Road (`.road`) & Angkot Bogor**:
   - Setiap chapter dihubungkan oleh jalan raya piksel selebar `var(--road)` dengan border `1px solid var(--ink)` dan marka putus-putus putih/krem (`repeating-linear-gradient(90deg, var(--paper) 0 16px, transparent 16px 32px)`).
   - Jalan berbelok bergantian kanan (`data-side="right"`) dan kiri (`data-side="left"`) menggunakan `.road-turn-in` dan `.road-turn-out`.
   - Ikon piksel **Angkot Bogor** (`.angkot`) bergerak mengikuti rute jalan saat pengguna melakukan scroll.
5. **VHS / Camcorder On-Screen Display (`.osd`)**:
   - Overlay tetap di sudut bawah layar (`z-index: 18`, `pointer-events: none`):
     - Kiri: Ikon play/pause/FF/Rew + mode (`PLAY`) + chip chapter (`CH 01`, `CH 02`, dst. dengan shadow `3px 3px 0 var(--ink)` dan border `2px solid #fff`) + nama chapter.
     - Kanan: 6 kotak progres warna-warni (`13px × 13px`, `border: 2px solid var(--ink)`) + timecode `SP 0:00:00:00`.
   - Teks putih memiliki outline piksel 4-arah (`text-shadow: 2px 0 0 var(--ink), -2px 0 0 var(--ink), 0 2px 0 var(--ink), 0 -2px 0 var(--ink)`).
6. **Checkered Ticker Bar**:
   - Pita marquee kuning (`#fbbc05`) di bawah Hero (`CODING ✦ UI/UX ✦ DATA & AI ✦ PROJECT ✦ KOMPETISI`) dibingkai pola papan catur hitam-putih (*checkered finish line*).
7. **Finale Letter Tiles (`.finale-tiles`)**:
   - Di footer (`JADI BAGIAN DARI`), tulisan `G D G O C  I P B` disusun dari ubin huruf individual (`1.22em × 1.42em`), masing-masing dengan warna Google (`blue`, `red`, `yellow`, `green`), kemiringan acak (`--r`), border putih, dan shadow `--ink`.

---

### 1.3 Arsitektur Halaman & Tata Letak

1. **Header / Navbar (`.header`)**: Sticky/top bar tinggi `88px`, `padding: 0 72px` (desktop), background `#faf9f2`. Berisi logo GDGoC IPB, 5 link navigasi dengan garis bawah dinamis (`--nav-accent`), toggle `ANIMASI NYALA`, dan tombol `.nav-cta` (`Masuk →`).
2. **Hero Section (`.hero`)**: Tinggi `812px` (`100vh - 88px`), latar adegan **3D Voxel Kampus IPB** (Graha Widya Wisuda, pepohonan voxel, awan, burung, bangku warna Google, dan Dino piksel). Kiri atas berisi `.slab-title` + `.hero-description` + CTA `Cara bergabung →`. Bawah tengah berisi tombol scroll `.hero-scroll` (`42px × 42px`).
3. **Marquee Ticker + Start Road**: Pita kuning bergerak + gerbang `START` menuju `.journey`.
4. **Chapter 01 — Kenalan (`#community`)**: Layout 2 kolom; kiri berisi `.slab-title` + lead text + blok kutipan Visi 2026/2027 bergaris kiri biru `4px`; kanan berisi diorama isometrik Dino piksel dengan speech bubble `.dino-speech`.
5. **Chapter 02 — Tiga Misi (`#misi`)**: Layout sticky split-view (tinggi total `2508px`); kiri berisi daftar 3 misi (`STRUCTURED LEARNING`, `APPLIED GROWTH`, `CONNECTED ECOSYSTEM`) dengan ikon kotak berwarna; kanan berisi `.story-frame` (`10px 10px 0 var(--accent)`) yang ilustrasi pikselnya berganti sesuai misi aktif.
6. **Chapter 03 — Pilih Jalurmu (`#explore`)**: Grid 3 kartu `.level` (`LEVEL 01 GDGOC CATALYST`, `LEVEL 02 TECH LEAGUE`, `LEVEL 03 TECH SUPPORT`) dengan header ikon berwarna, ilustrasi piksel, deskripsi, dan efek tilt/angkat saat dipilih/hover.
7. **Chapter 04 — Setahun Bersama (`#setahun`)**: Header dengan ilustrasi kalender + stopwatch piksel, diikuti **Gantt Chart Timeline** (`DES 2026` – `JAN 2027`) dengan garis vertikal merah `HARI INI` dan daftar milestone bernomor (`BERLANGSUNG`, `AKAN DATANG`).
8. **Chapter 05 — Dari IPB untuk Bogor (`#bogor`)**: Panorama piksel **Skyline Bogor** (7 landmark: Gerbang IPB Dramaga, Tugu Kujang, Lawang Salapan, Istana Bogor, Stasiun Bogor, Graha Widya Wisuda, Gedung AHN) + banner CTA `Siap mulai perjalananmu?`.
9. **Footer & Bogor Run Mini-Game (`#join` / `.join-footer`)**: Bagian atas berisi `.finale-tiles` (`GDGOC IPB`), CTA Discord, dan kanvas interaktif **Bogor Run** (Dino Runner dengan latar Tugu Kujang & Gunung Salak, tombol `Ikut main →` dan pause). Bagian bawah berisi 3 kolom footer links.

---

## 2. Sistem Tipografi (Typography)

Website memadukan **5 font family** (dimuat via `.woff2` lokal dengan `font-display: swap` dan metric-matched fallback):

| Alias CSS / Font | Sumber File (`.woff2`) | Weight | Peran Utama |
| :--- | :--- | :--- | :--- |
| `vcr` (`--font-vcr`) | `vcr_osd_mono.woff2` | `400` | Display heading utama (H1, H2 `.slab-title`), `.osd` HUD, `.finale-title` |
| `pixel` (`--font-pixel`) | `pixelify_sans_latin_wght_normal.woff2` | `400–700` | Sub-heading piksel (`Tech League`, `Siap mulai perjalananmu?`), `.dino-speech`, fallback `vcr` |
| `poppins` (`--font-poppins`) | `poppins_latin_{400,500,600}_normal.woff2` | `400, 500, 600` | Seluruh body copy, navigasi, tombol CTA, deskripsi kartu |
| `mono` (`--font-mono`) | `jetbrains_mono_latin_wght_normal.woff2` | `100–800` | `.chapter-badge` (`01 KENALAN`), `.motion-switch`, tanggal timeline, label teknis |
| `space` (`--font-space`) | `space_grotesk_latin_wght_normal.woff2` | `300–700` | Font sekunder tambahan (tersedia di `:root` / `@font-face`) |

### Skala Tipografi (Desktop `1440px`)

| Elemen / Role | Font Family | Ukuran (`font-size`) | Weight | Line Height | Letter Spacing | Transform |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **H1 Hero** (`#hero-heading`) | `vcr, pixel, monospace` | `63.36px` | `400` | `1` (`63.36px`) | `0px` | `uppercase` |
| **H2 Chapter** (`.chapter-title`) | `vcr, pixel, monospace` | `51.84px` | `400` | `1` (`51.84px`) | `0px` | `uppercase` |
| **H2 Finale** (`#join-heading`) | `vcr, pixel, monospace` | `clamp(26px, 3.1vw, 44px)` | `400` | `1` (`44px`) | `0px` | `uppercase` |
| **H3 Misi** (`STRUCTURED LEARNING`, dll.) | `vcr, pixel, monospace` | `33.12px` | `400` | `1.05` (`34.78px`) | `0px` | `uppercase` |
| **H3 Program Card** (`TECH LEAGUE`, dll.) | `vcr, pixel, monospace` | `26.64px` | `400` | `1.1` (`29.3px`) | `0px` | `uppercase` |
| **H3 Banner / Sub-judul Piksel** | `pixel, monospace` | `24px` – `34.56px` | `500` | `1.1` | `-0.01em` | `none` |
| **Dino Speech** (`.dino-speech`) | `pixel, monospace` | `16px` | `500` | `1.4` (`22.4px`) | `normal` | `none` |
| **VHS OSD** (`.osd`) | `vcr, pixel, monospace` | `17px` | `400` | `1` | `normal` | `uppercase` |
| **Visi / Lead Highlight** | `poppins, sans-serif` | `18px` | `500` | `1.7` (`30.6px`) | `normal` | `none` |
| **Hero Description** (`.hero-description`) | `poppins, sans-serif` | `16px` | `400` | `1.8` (`28.8px`) | `normal` | `none` |
| **Chapter Lead** (`.chapter-lead`) | `poppins, sans-serif` | `15px` | `400` | `1.9` (`28.5px`) | `normal` | `none` |
| **Body Default** (`body`) | `poppins, sans-serif` | `14px` | `400` | `1.8` (`25.2px`) | `normal` | `none` |
| **Navigasi & Nav CTA** | `poppins, sans-serif` | `13px` | `500` | `1.8` (`23.4px`) | `normal` | `none` |
| **Button Standard** (`.button`) | `poppins, sans-serif` | `12px` (Hero/Footer: `14px`) | `500` | `1.8` | `normal` | `none` |
| **Chapter Badge** (`.chapter-badge`) | `mono, monospace` | `12px` | `500` | `1` (`12px`) | `0.09em` (`1.08px`) | `uppercase` |
| **Motion Switch** (`.motion-switch`) | `mono, monospace` | `10px` | `500` | `1` (`10px`) | `0.08em` (`0.8px`) | `uppercase` |

---

## 3. Sistem Animasi & Motion

### 3.1 Arsitektur & Kontrol Motion

1. **Global Motion Switch (`[data-motion="on" | "off"]`)**:
   - Seluruh animasi dekoratif dikontrol oleh atribut `data-motion="on"` pada root, yang dapat dimatikan pengguna lewat tombol `.motion-switch` (`ANIMASI NYALA`) di navbar.
   - Saat `data-motion="off"`, rule CSS berikut menonaktifkan semua transisi & animasi secara instan:
     ```css
     [data-motion="off"],
     [data-motion="off"] *,
     [data-motion="off"] ::before,
     [data-motion="off"] ::after,
     [data-motion="off"] ::backdrop {
       scroll-behavior: auto !important;
       transition: none !important;
       animation: none !important;
     }
     ```
2. **Reduced Motion**: Mendukung `@media (prefers-reduced-motion: reduce)` dan `@media (prefers-reduced-motion: no-preference)`.
3. **Smooth Scroll**: Menggunakan **Lenis** (`html.lenis`) untuk interpolasi scroll yang halus dan sinkronisasi progres jalan piksel + HUD timecode.

---

### 3.2 Prinsip Easing & Timing

- **Stamp / Overshoot Pop**: `cubic-bezier(0.34, 1.56, 0.64, 1)` (`240ms–300ms`) — memberi efek "stempel" memantul pada `.slab`, `.chapter-badge`, `.level`, dan `.finale-tiles`.
- **Smooth Rise**: `cubic-bezier(0.22, 1, 0.36, 1)` (`300ms–560ms`) — untuk teks masuk (`.hero-description`, `.hero-scroll`, `.pixel-cluster`).
- **Retro Stepped Motion (`steps(n)` / `step-end`)**: Karakteristik utama website ini! Banyak animasi memakai `steps(2)`, `steps(3)`, `steps(4)`, `steps(5)`, `steps(6)`, atau `step-end` untuk meniru frame-rate konsol retro 8-bit/16-bit (angkot, dither reveal, kedip kursor, sprite dino, tracking VHS).

---

### 3.3 Katalog `@keyframes` (Ekstrak CSS Asli)

```css
/* 1. Efek stempel memantul untuk .slab, badge, button, & kartu */
@keyframes stamp {
  0% {
    opacity: 0;
    rotate: calc(var(--tilt, 0deg) - 7deg);
    scale: var(--stamp-from, 1.55);
  }
  30% { opacity: 1; }
}

/* 2. Teks & elemen naik halus */
@keyframes rise {
  0% {
    opacity: 0;
    translate: 0px 22px;
  }
}

/* 3. Jatuhnya ubin huruf GDGOC IPB di footer */
@keyframes tile-drop {
  0% {
    opacity: 0;
    translate: 0px -40px;
    scale: 1 0.05;
  }
  25% { opacity: 1; }
}

/* 4. Munculnya gedung skyline Bogor dari bawah */
@keyframes skyline-rise {
  0% { scale: 1 0; }
}

/* 5. Transisi dither piksel pada gambar misi & kartu level */
@keyframes story-dither {
  0%   { mask-image: var(--dither-1); }
  33%  { mask-image: var(--dither-2); }
  66%  { mask-image: var(--dither-3); }
  100% { mask-image: none; }
}

/* 6. Tag misi masuk dari kiri secara bertahap */
@keyframes story-tag-in {
  0%   { translate: -48px; }
  100% { translate: 0px; }
}

/* 7. Efek glitch VHS tracking pada judul chapter */
@keyframes tracking {
  0%   { top: var(--a); height: 3px; }
  33%  { top: var(--b); height: 6px; }
  66%  { top: var(--c); opacity: 0.6; height: 2px; }
  100% { opacity: 0; }
}
@keyframes tracking-shift {
  0%   { translate: 3px; }
  25%  { translate: -2px; }
  50%  { translate: 2px; }
  75%  { translate: -1px; }
  100% { translate: 0px; }
}

/* 8. Animasi idle Angkot Bogor di jalan piksel */
@keyframes angkot-idle {
  50% { translate: 0px -1px; }
}

/* 9. Kedip kursor / ikon PLAY di OSD & preloader */
@keyframes cursor-blink {
  50% { opacity: 0; }
}

/* 10. Kursor pilihan kartu level */
@keyframes level-cursor {
  50% { translate: -50% -4px; }
}

/* 11. Preloader pixel converge & scatter */
@keyframes pixel-converge {
  0% {
    transform: translate(
      calc(var(--sx) - var(--mark-x) - var(--x) * 1em),
      calc(var(--sy) - var(--mark-y) - var(--y) * 1em)
    ) scale(var(--grow));
  }
}
@keyframes pixel-scatter {
  100% {
    transform: translate(calc((var(--x) - 7.5) * 5em), calc((var(--y) - 4) * 5em));
    opacity: 0;
  }
}
@keyframes preloader-breathe {
  0%, 70%, 100% { opacity: 0.6; transform: translateY(0px); }
  35% { opacity: 1; transform: translateY(-5px); }
}
@keyframes cell-out {
  100% { visibility: hidden; }
}
@keyframes cluster-return {
  0% { translate: var(--out); }
}
```

---

### 3.4 Koreografi Animasi per Bagian

1. **Preloader & Intro Sequence**:
   - Piksel logo berkumpul (`pixel-converge`, `0.7s cubic-bezier(.65, 0, .35, 1)`), diikuti blok loading (`preloader-breathe`, `1.4s ease-in-out infinite`) dan kursor berkedip (`cursor-blink`, `0.66s steps(2) infinite`).
   - Saat selesai (`is-revealing`), sel piksel menghilang (`cell-out`) dan piksel logo berhamburan keluar (`pixel-scatter`, `0.42s`).
2. **Hero Entrance Sequence (`data-revealed`)**:
   - `80ms`: Slab baris 1 (`BELAJAR TEKNOLOGI`) → `stamp` (`0.3s`, `cubic-bezier(0.34, 1.56, 0.64, 1)`)
   - `380ms`: Slab baris 2 (`BARENG GDGOC IPB`) → `stamp` (`0.3s`)
   - `720ms`: `.hero-description` → `rise` (`0.45s`, `cubic-bezier(0.22, 1, 0.36, 1)`)
   - `980ms`: Tombol `.button-blue` → `stamp` (`0.26s`)
   - `1250ms`: Tombol `.hero-scroll` → `rise` (`0.3s ease-out`)
   - Background: `<canvas>` 3D voxel animasi ambient (awan, burung terbang, Dino idle).
3. **Scroll-Triggered Reveals (`[data-enter="go"]`)**:
   - `.chapter-badge`: `stamp` (`0.24s`).
   - `.chapter-title .slab`: `stamp` (`0.3s`, delay `0.4s`).
   - `.journey[data-wobble]`: Efek VHS tracking horizontal (`tracking` `0.26s step-end` + `tracking-shift` `0.24s step-end`).
   - `.levels .level`: `stamp` (`0.26s`, `--stamp-from: 1.14`) dengan stagger `0ms`, `140ms`, `280ms`.
   - `.skyline-row > *`: 7 landmark Bogor tumbuh dari bawah (`skyline-rise`, `0.28s`, stagger `calc(var(--k) * 60ms)`).
   - `.finale-title .finale-tiles i`: Ubin huruf jatuh berurutan (`tile-drop`, `0.26s`, delay `calc(0.52s + var(--k) * 90ms)`).
4. **Animasi Ambient & Scroll-Linked Berkelanjutan**:
   - **Angkot Bogor**: Berjalan di sepanjang `.road` mengikuti posisi scroll + getaran mesin `angkot-idle` (`0.5s steps(2) infinite`).
   - **VHS OSD**: Ikon `▶ PLAY` berkedip (`cursor-blink`, `1.6s steps(2) infinite`), label `CH 01–05` & kotak progres berubah otomatis sesuai chapter aktif, dan timecode `SP 0:00:xx:xx` berjalan real-time.
   - **Chapter 02 Story Frame**: Saat scroll melewati Misi 01–03, `.story-frame` mengganti warna `box-shadow` (`transition: box-shadow 0.3s steps(3)`), tag misi masuk (`story-tag-in`, `0.32s steps(4)`), dan gambar ilustrasi berganti dengan efek `story-dither` (`0.42s`, `mask-size: 28px 28px`).
   - **Footer Bogor Run**: Kanvas game Dino interaktif (`data-playing="true"` menyembunyikan `.osd` dan `.finale-clusters`).

---

### 3.5 Micro-Interactions & Hover States

| Elemen | Properti Transisi | Efek Hover / Active |
| :--- | :--- | :--- |
| **`.navigation > a::after`** | `transform 0.25s, background 0.25s` | Garis bawah `3px` tumbuh dari kiri (`scaleX(0)` → `scaleX(1)`) dengan warna `--nav-accent` dinamis per section |
| **`.nav-cta`** | `background 0.2s, translate 0.2s` | Pergeseran posisi & background hover |
| **`.hero .button`** | `translate 0.2s` | Hover: `translate: 0 -3px`, background `#1d57bb`; Active: `translate: 0` |
| **`.level` (Program Card)** | `translate 0.24s steps(3), rotate 0.24s steps(3), box-shadow 0.24s steps(3)` | Kartu miring/terangkat dengan bayangan berwarna `--accent` dan `.level-cursor` memantul (`level-cursor`, `0.8s steps(2) infinite`) |
| **`.program-grid li > a`** | `border-color 0.2s, box-shadow 0.2s, transform 0.2s` | Feedback interaktif pada tautan program |

---

## 4. Perilaku Responsif

Website memiliki breakpoint utama pada `@media (max-width: 960px)` / `(min-width: 961px)`, `(max-width: 760px)`, `(max-width: 639px)`, hingga `(max-width: 360px)`:
- **Navbar Mobile (`390px`)**: Link navigasi & `.motion-switch` disembunyikan ke dalam tombol hamburger `.menu-toggle` (`border: 1px solid var(--ink)`).
- **Hero Mobile**: Teks dan tombol CTA ditata terpusat (`text-align: center`) di atas adegan 3D voxel Kampus IPB yang memenuhi bagian bawah layar.
- **Chapter 02 (`.story`)**: Efek sticky split-view & transisi `story-dither` aktif khusus pada `(min-width: 961px)`; di bawah itu konten ditumpuk secara vertikal.
- **Typografi Responsif**: Menggunakan `clamp()` (contoh: `.finale-title` memakai `clamp(26px, 3.1vw, 44px)`, `.finale-tiles` memakai `clamp(22px, 3.9vw, 50px)`).
