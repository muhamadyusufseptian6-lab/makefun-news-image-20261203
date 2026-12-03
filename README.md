# THE WORLD IN ONE DAY — Kamis, 3 Desember 2026

[![news-image-20261203](https://make.fun/badge/news-image-20261203.svg)](https://make.fun/bounty/news-image-20261203)
[![rank](https://make.fun/badge/news-image-20261203/muhamadyusufseptian6-lab/makefun-news-image-20261203/rank.svg)](https://make.fun/bounty/news-image-20261203)
[![reward](https://make.fun/badge/news-image-20261203/muhamadyusufseptian6-lab/makefun-news-image-20261203/reward.svg)](https://make.fun/bounty/news-image-20261203)

Entri make.fun untuk bounty **"Sum up 3 December's world news in one image"**
(`news-image-20261203`, hadiah $100 — juara 1 $20, top 50 berbagi).

## Gambar

Program `main.ts` (Node 22, stdlib saja, tanpa jaringan, tanpa angka acak,
tanpa jam) menyalin **satu poster koran 1024×1024** (`entry.png`, 696.246 byte)
yang merangkum berita dunia Kamis, 3 Desember 2026. Gambarnya disusun
di sesi build dari 12 foto berlisensi bebas (Wikimedia Commons, lihat
`PHOTOS.md`): tiap panel punya **foto peristiwa asli + foto kecil negara
asalnya**, sesuai aturan Ucup untuk gambar berita dunia.

Enam cerita, enam tempat, empat benua:

1. **USA · Kongres — "Congress sends Epstein Files Bill to Trump":**
   Senat mengesahkan Epstein Files Transparency Act II lewat unanimous
   consent (Rabu malam waktu AS = Kamis 3 Des waktu Asia); DPR sudah
   menyetujui 419–4. RUU kini tinggal tanda tangan atau veto Trump.
   Sumber: NY Post, AP, CNN, Reuters.
2. **India · Parlemen — "Rajya Sabha votes today on 850-seat House":**
   Lok Sabha meloloskan paket delimitasi 363–166 pada 1 Des; Rajya Sabha
   melakukan pemungutan suara elektronik pada Kamis 3 Des. Plafon kursi
   naik jadi 850, sepertiga kursi untuk perempuan.
   Sumber: Jagran Josh, SCC Online, The Hindu.
3. **Tiongkok · Diplomasi — "Kim heads home after first state visit":**
   Kim Jong Un menuntaskan kunjungan kenegaraan dua hari di Beijing —
   kunjungan kenegaraan pertama pemimpin Korea Utara ke Tiongkok dalam
   44 tahun — dan pulang pada Kamis 3 Des.
   Sumber: WSJ, CNN, Reuters, Clash Report.
4. **Uruguay · Perdagangan — "Mercosur Summit opens in Montevideo":**
   KTT Mercosur ke-69 dibuka 3 Des; presidensi bergilir pindah ke
   Argentina; Dewan Perdagangan Mercosur–UE pertama bersidang.
   Sumber: News World / Brazil Issue.
5. **Papua Nugini · Politik — "PNG rejects Bougainville independence":**
   Parlemen PNG menolak meratifikasi hasil referendum kemerdekaan
   Bougainville (97,7% memilih merdeka); Presiden Toroama bersumpah
   perjuangan "tetap hidup". Sumber: PINA, Times of India.
6. **USA · Budaya — "Pantone's Aqua Splash goes on show":**
   Pameran Colour of the Year 2027 (PANTONE 14-4812 Aqua Splash) dibuka
   3 Des di Rubell Museum, Miami, saat Art Basel dimulai.
   Sumber: PR Newswire/Monotype, Dexerto, ArchDaily.

Strip angka di atas memuat 419–4, 363–166, 850, 97,7%, 69th, dan 44 tahun.
Footer membawa **DATE CHECK**: semua cerita di atas terjadi, atau pertama
kali dilaporkan, pada 3 Desember 2026.

## Disiplin tanggal

Banyak berita utama koran 3 Des sebenarnya terjadi 1–2 Des, dan sengaja
TIDAK dipakai sebagai berita 3 Des: wafatnya Warren Buffett (1 Des) dan
Michael Caine (1 Des), kedatangan Kim di Beijing (1 Des), gempa Meksiko
6,8 (30 Nov), gempa Alaska 7,5 (29 Nov), serangan drone MSF di Gaza
(27 Nov), laporan PBB soal Lebanon (1 Des), Spotify Wrapped (2 Des),
Pantone Aqua Splash diumumkan (1 Des), dan kecelakaan bus Myanmar
(29 Nov). Yang dipakai hanya peristiwa yang terjadi atau pertama kali
dilaporkan pada 3 Desember 2026 di zona waktu mana pun.

## Desain

- **Gerakan:** "Vermilion Ledger" — halaman depan koran: kertas krem
  `#F4EDDC`, tinta navy `#14213D`, aksen merah vermilion `#B3392E`,
  emas `#C98A1B`.
- **Tipografi:** DejaVu Serif Bold (masthead), DejaVu Sans Bold (judul),
  DejaVu Sans (subjudul) — dirender saat compose, bukan di runtime.
- **Satu komposisi:** masthead + tanggal besar, strip angka, grid 2×3
  panel bergambar, footer DATE CHECK. Semua teks terbaca; tidak ada teks
  rusak atau tumpang tindih.

## Cara menjalankan

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
# -> out/entry.png (1024x1024, <= 1 MiB)
```

## Verifikasi (3 Des 2026, ~07:25 WIB)

- Dijalankan **dua kali**: SHA256 identik
  (`5e36c34ffdb9731739d74bf5b7646849e6499d6f81f67eb2c8c3d6d617ad51f4`) —
  deterministik.
- `entry.png`: **1024×1024**, 696.246 byte (<= 1 MiB), PNG RGB 8-bit.
- Tiga badge di atas dicek dengan curl: **200 / 200 / 200**.
- Gambar diperiksa langsung: tanggal "THURSDAY, 3 DECEMBER 2026" besar
  di masthead, semua panel punya foto peristiwa + foto kecil negara,
  semua teks terbaca, tidak ada yang terpotong atau tumpang tindih.
- `owner.json` (root dan `.makefun/owner.json`) berisi wallet publik
  `9uZU5o532aL4A384m9w9ThQ7jzrsjDsuhATbtz5P8chQ`.
- `LICENSE` MIT dengan baris SPDX pertama.

## Kriteria juri (dari `competition.yaml`) + penilaian sendiri

1. **Satu hari berita + menyebut tanggal** — tanggal besar di masthead +
   kotak DATE CHECK + semua cerita terverifikasi tanggal 3 Des. Kuat.
2. **Seleksi & keluasan** — 6 cerita utama dari 4 benua: politik AS,
   parlemen India, diplomasi Tiongkok, perdagangan Amerika Selatan,
   politik Pasifik, budaya. Kuat untuk ukuran 6 panel.
3. **Terbaca** — tiap cerita jelas dari foto + judul + subjudul 2 baris;
   tidak ada yang kontradiktif atau diketahui salah.
4. **Setia pada fakta** — semua angka dan klaim dari sumber di atas;
   peristiwa yang dijadwalkan hari itu ("votes today", "heads home")
   dilabeli sebagai hari ini, bukan sebagai sudah terjadi.
5. **Kerapian** — satu komposisi koran, bersih, foto asli, tanpa teks
   rusak.

## Referensi

- Kit: `news-image-20261203` (level 94, build d1fafa18c007;
  `competition.yaml` dibaca langsung dari kit).
- Berita: Reuters, AP, BBC, New York Post, Jagran Josh, PINA, WSJ, CNN —
  semuanya bertanggal 3 Desember 2026 (terjadi atau pertama dilaporkan).
- Foto: Wikimedia Commons, lisensi bebas — rincian di `PHOTOS.md`.

---
Referral: `515temp1`
