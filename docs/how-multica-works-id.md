# Cara kerja Midas, Labs Playdev, dan Labs Multica

Panduan ini menjelaskan tiga lapisan yang bekerja sama di ruang kerja QA. Saya pakai teknik Feynman. Mulai dari gambaran paling sederhana, lalu bedah tiap bagian dengan bahasa sehari-hari, lalu ikuti satu tugas dari awal sampai selesai. Di bagian akhir ada beberapa pertanyaan untuk menguji apakah kamu sudah paham.

Di panduan ini tidak ada kredensial, tautan internal, data pelanggan, atau data kantor.

Versi bahasa Inggris sederhana: [how-multica-works.md](how-multica-works.md).

## Isi

1. [Intinya dalam satu menit](#1-intinya-dalam-satu-menit)
2. [Langkah pertama Feynman: jelaskan ke pemula](#2-langkah-pertama-feynman-jelaskan-ke-pemula)
3. [Midas: pintu masuk ke banyak model AI](#3-midas-pintu-masuk-ke-banyak-model-ai)
4. [Labs Playdev: gedung tempat mesin hidup](#4-labs-playdev-gedung-tempat-mesin-hidup)
5. [Labs Multica: meja kerja dan papan tugas](#5-labs-multica-meja-kerja-dan-papan-tugas)
6. [Ketiganya bekerja sama bagaimana](#6-ketiganya-bekerja-sama-bagaimana)
7. [Salah paham yang sering muncul](#7-salah-paham-yang-sering-muncul)
8. [Cari masalah dalam tiga menit](#8-cari-masalah-dalam-tiga-menit)
9. [Aturan keamanan](#9-aturan-keamanan)
10. [Uji pemahaman gaya Feynman](#10-uji-pemahaman-gaya-feynman)

## 1. Intinya dalam satu menit

Bayangkan sebuah kantor. Ada tiga bagian.

| Lapisan | Tugasnya | Gambaran di kantor |
| --- | --- | --- |
| Midas | Memberi agent akses ke banyak model AI | Otaknya |
| Labs Playdev | Menghidupkan runtime dan container | Gedungnya |
| Labs Multica | Menyimpan tugas, komentar, dan hasil | Meja kerja dan papan tugas |

Ketiganya satu rantai:

> Labs Multica tempat kamu bekerja. Labs Playdev tempat mesinnya hidup. Midas yang membuat mesinnya bisa berpikir.

Alur satu tugas seperti ini:

```mermaid
sequenceDiagram
    actor Kamu
    participant M as Labs Multica
    participant P as Labs Playdev
    participant D as Midas
    Kamu->>M: Tulis tugas
    M->>P: Kirim tugas ke runtime
    P->>D: Minta jawaban model
    D-->>P: Kembalikan jawaban model
    P-->>M: Tulis hasil
    M-->>Kamu: Tampilkan hasil untuk ditinjau
```

Tiap lapisan punya tugas sendiri. Satu lapisan tidak bisa diganti lapisan lain.

## 2. Langkah pertama Feynman: jelaskan ke pemula

Coba bayangkan begini. Kamu menulis satu tugas di secarik kertas, lalu menempelkannya di papan. Seorang pekerja di gedung lain membaca kertas itu. Ia perlu berpikir keras, jadi ia menelepon seorang rekan yang bisa memakai banyak model AI. Setelah dapat jawaban, ia menulis hasilnya dan menaruhnya di bawah kertasmu. Kamu membaca hasil itu, lalu memutuskan langkah berikutnya.

Itulah cara kerja seluruh sistem.

- Papannya adalah **Labs Multica**.
- Gedung dan pekerjanya adalah **Labs Playdev** dan runtime.
- Rekan yang menyediakan model AI adalah **Midas**.

Sekarang kita buka satu per satu.

## 3. Midas: pintu masuk ke banyak model AI

### Midas itu apa

Midas adalah API gateway untuk model AI. API gateway artinya satu pintu untuk banyak layanan. Kamu mengirim permintaan ke satu alamat, lalu gateway meneruskannya ke model yang kamu pilih.

Dengan Midas, kamu tidak perlu mendaftar ke tiap penyedia model satu per satu. Cukup satu API key. Midas yang meneruskan permintaan ke model dari penyedia yang berbeda.

### Midas untuk apa

Ada empat tugas utama Midas:

1. Menyediakan satu pintu akses ke banyak model AI.
2. Meneruskan tiap permintaan ke model yang dipilih.
3. Mengatur kuota harian untuk tiap tingkat layanan.
4. Mencatat pemakaian dan biaya di satu dashboard.

### Agent memakai Midas bagaimana

Runtime menyimpan API key dan base URL Midas. Agent tidak pernah menulis key itu di jawaban.

Saat agent butuh model, runtime mengirim permintaan ke Midas. Permintaan itu menyebut nama model yang dipilih. Midas meneruskannya ke penyedia model. Penyedia mengembalikan jawaban, lalu Midas meneruskannya balik ke runtime.

Format nama modelnya seperti `midas/<nama-model>`. Daftar model bisa berubah. Pengelola workspace yang mengatur daftar itu.

### Yang perlu kamu tahu sehari-hari

- Agent sudah tersambung ke Midas. Kamu tidak perlu mengatur koneksi setiap hari.
- Kalau jawaban agent kosong atau berhenti tanpa hasil, cek dulu key dan kuota Midas.
- Kalau ada pertanyaan soal biaya, buka dashboard Midas.
- Jangan menyalin API key Midas ke laptop pribadi tanpa izin.

### Kalau mau menyambungkan aplikasi lain

Aplikasi yang mendukung format OpenAI compatible bisa diarahkan ke Midas.

1. Buka pengaturan provider di aplikasi.
2. Buat profil provider baru.
3. Pilih `OpenAI Compatible` sebagai tipe API.
4. Isi base URL dari portal Midas.
5. Salin API key dari halaman token di portal Midas.
6. Tempel API key ke profil provider.
7. Pilih nama model, lalu simpan.
8. Kirim satu pertanyaan pendek. Kalau aplikasi menjawab, sambungannya sudah benar.

Jangan pernah menempel API key ke chat, dokumen, issue, atau repo.

## 4. Labs Playdev: gedung tempat mesin hidup

### Labs Playdev itu apa

Labs Playdev adalah lab Docker berbasis peramban. Docker menjalankan container. Container itu komputer kecil yang terisolasi di dalam komputer lain.

Kamu tidak perlu memasang Docker di laptop. Buka Labs Playdev di peramban, buat container, lalu buka terminal atau editor web di dalamnya.

### Labs Playdev untuk apa

Di susunan ini, Labs Playdev punya tiga tugas:

1. Menjalankan container untuk runtime agent.
2. Menjalankan server Multica.
3. Menyediakan tempat sementara untuk uji coba, perintah, dan layanan kecil.

Labs Playdev bukan alat uji QA. Pekerjaan uji tetap di Jira, Squash, atau alat uji lain. Labs Playdev hanya tempat mesinnya jalan.

### Dua menu yang sering tertukar

Ada dua menu utama di Labs Playdev. Tugasnya beda.

| Menu | Instances | Apps |
| --- | --- | --- |
| Untuk apa | Coba perintah, uji jaringan, belajar di terminal | Jalankan layanan web atau demo dengan tautan publik |
| Berapa lama hidup | Sementara, hanya selama sesi | Tetap, ada di alamat yang sama |
| Setelah sesi selesai | Instance dan isinya hilang | Aplikasi tetap hidup dan menyala saat dibuka |
| Cara membukanya | SSH atau editor web | Tautan aplikasi |

Pakai Instances kalau sedang belajar atau mencoba. Pakai Apps kalau mau membagikan layanan di alamat yang tetap.

### Kenapa runtime ada di sini

Runtime agent dan server Multica berjalan di container Playdev. Runtime membaca tugas dari Multica. Ia memuat instruksi dan skill agent, lalu memanggil Midas saat agent butuh model.

Ada satu keuntungan besar. Kamu tidak perlu memasang aplikasi agent di laptop. Untuk mengelola lab, cukup buka peramban. Untuk tugas sehari-hari, cukup buka aplikasi Multica.

### Batasannya

- Instance itu sementara. Jangan simpan satu-satunya salinan berkas penting di dalam instance.
- Jangan menyimpan data produksi atau kredensial rahasia di lab.
- Layanan di dalam container harus mendengarkan `0.0.0.0` kalau orang lain perlu membukanya.
- Kalau tautan pratinjau mengembalikan `404` atau connection refused, cek dulu apakah layanannya menyala dan port-nya benar.

## 5. Labs Multica: meja kerja dan papan tugas

### Labs Multica itu apa

Labs Multica adalah ruang kerja tempat kamu menulis tugas, menugaskan agent, dan membaca hasil. Di susunan ini, server Multica berjalan di Labs Playdev. Karena itu banyak orang menyebutnya Labs Multica.

Multica menyimpan tiap tugas sebagai issue. Semua komentar, tautan berkas, dan status tinggal di issue itu. Kamu bisa membuka issue lama dan membaca riwayatnya kapan saja.

### Labs Multica untuk apa

Ada lima tugas utama Labs Multica:

1. Menyimpan tugas sebagai issue dan sub-issue.
2. Menugaskan pekerjaan ke orang atau agent.
3. Memulai satu run agent saat issue di-assign ke agent.
4. Menyimpan komentar, artefak, tautan bukti, dan status.
5. Menjadi satu tempat untuk melihat posisi pekerjaan.

### Istilah penting

| Istilah | Artinya |
| --- | --- |
| Issue | Satu tugas. Issue bisa punya sub-issue |
| Sub-issue | Tugas yang lebih kecil di bawah issue induk |
| Assign | Memilih siapa yang mengerjakan. Assign ke agent memulai satu run |
| Agent | Pekerja dengan instruksi, skill, dan alat sendiri |
| Run | Satu eksekusi agent dari mulai sampai lapor |
| Workspace | Ruang terpisah dengan issue, agent, dan pengaturan sendiri |
| Instruction | Aturan tetap yang dibaca agent di setiap run |
| Skill | Panduan yang dimuat agent saat tugas membutuhkannya |
| Daemon | Program kecil di runtime yang menunggu tugas |
| Runtime | Mesin yang menjalankan daemon dan agent |
| Autopilot | Tugas terjadwal atau terpicu untuk agent |
| Gate | Titik persetujuan manusia sebelum pekerjaan lanjut |

### Agent bekerja di Multica bagaimana

Tiap agent punya tiga lapis pengaturan:

1. **Instruksi.** Ini menentukan peran, batasan, gaya bahasa, dan definisi selesai.
2. **Skill.** Ini menjelaskan cara kerja khusus, misalnya membaca requirement atau menulis Gherkin.
3. **Akses alat.** Ini berupa token atau variabel lingkungan di runtime.

Instruksi dan skill disimpan di repo Git. Kalau mau mengubah cara kerja agent, kamu mengedit berkas di repo itu. Agent membaca versi terbaru di run berikutnya. Riwayat Git menunjukkan siapa yang mengubah aturan dan kapan.

### Pola QA yang aman

Ruang kerja QA bisa membagi pekerjaan ke beberapa peran. Tiap peran punya batas yang jelas.

| Peran | Tugas utama | Batas |
| --- | --- | --- |
| Koordinator | Memecah tujuan jadi sub-issue, menjaga gate, dan merangkum hasil | Tidak menulis requirement atau test case |
| Penyusun requirement | Membaca tiket Jira dan menulis dokumen requirement | Jira hanya dibaca |
| Penulis test case | Mengubah requirement jadi test case dan cek duplikasi | Tidak mengeksekusi test case |
| Reviewer test case | Meninjau cakupan, duplikasi, dan mutu | Hanya mengubah status review dan label |
| Agent eksekusi | Menyiapkan struktur eksekusi, mencatat hasil, dan melacak defect | Tidak mengubah requirement atau isi test case |

Alur QA normal punya tiga titik persetujuan manusia:

1. **Rencana** disetujui dulu. Isinya daftar issue, urutan, tingkat risiko, dan definisi selesai.
2. **Paket test case** disetujui satu per satu. Isinya cakupan, asumsi, pertanyaan terbuka, temuan review, dan status akhir.
3. **Hasil** disetujui di akhir. Isinya status eksekusi, defect, dan rekomendasi rilis.

Agent menyiapkan bahan, draft, dan pemeriksaan. Keputusan tetap di tangan manusia.

### Dipakai sehari-hari

1. Buka daftar issue di workspace.
2. Buat issue dan tulis permintaan pakai bahasa biasa.
3. Assign issue ke agent yang sesuai. Assign langsung memulai satu run.
4. Buka issue yang sama untuk membaca hasil. Hasilnya muncul sebagai komentar.
5. Tulis koreksi di issue yang sama kalau hasilnya kurang.
6. Buka tautan bukti atau berkasnya sebelum kamu menyetujui hasil.

### Untuk pengelola: siapkan dari nol

Pengelola workspace menjalankan perintah ini sekali di host runtime:

```bash
multica setup self-host
multica login
multica daemon start
multica daemon autostart enable
```

Setelah itu, pastikan layanannya siap:

```bash
multica daemon status
multica runtime list
```

Daemon harus menunjukkan `running`. Runtime harus menunjukkan `online`. Setelah itu buat workspace, tambahkan agent, pasang instruksi dan skill, lalu isi variabel lingkungan yang dibutuhkan.

## 6. Ketiganya bekerja sama bagaimana

### Yang harus siap sebelum dipakai harian

Ada lima hal yang harus siap:

1. Server Multica berjalan di Labs Playdev.
2. Runtime agent berjalan di container Labs Playdev. Daemon-nya menyala.
3. Midas sudah tersambung. API key dan nama model ada di runtime.
4. Instruksi dan skill ada di workspace atau di repo yang bisa dibaca agent.
5. Akses alat tersedia sebagai variabel lingkungan di runtime. Contohnya token untuk Jira, Squash, dan GitHub.

Kredensial selalu tinggal di runtime. Jangan pernah menaruhnya di issue, chat, atau dokumen.

### Satu tugas dari awal sampai akhir

Contoh: seseorang minta agent menulis test case dari sebuah requirement.

1. Orang itu menulis issue di Labs Multica. Isinya tujuan, tautan requirement, cakupan, dan definisi selesai.
2. Orang itu meng-assign issue ke agent. Multica mencatat tugas dan memanggil runtime yang terdaftar.
3. Runtime di Labs Playdev menerima tugas. Daemon membangunkan agent dan memuat instruksi serta skill.
4. Agent membaca issue dan requirement. Ia mengecek apakah ada butir yang belum jelas.
5. Agent memanggil Midas saat perlu berpikir atau menulis. Midas meneruskan permintaan ke model yang dipilih, lalu mengembalikan jawabannya.
6. Agent memakai alat yang diizinkan. Kalau punya izin, ia membaca Jira atau Squash lewat API dengan token di runtime.
7. Agent menulis hasil ke Multica. Hasilnya muncul sebagai komentar, daftar pertanyaan, atau berkas di repo.
8. Orang itu membaca hasil dan memutuskan. Ia menyetujui hasil atau menulis permintaan revisi.

Kalau ada permintaan revisi, agent membaca komentar itu di run berikutnya.

### Kenapa ketiganya harus ada

| Lapisan yang hilang | Akibatnya |
| --- | --- |
| Multica mati | Kamu tidak bisa membuat tugas atau membaca hasil. Runtime tidak punya antrean tugas |
| Playdev mati | Runtime dan server ikut berhenti. Tugas tidak bisa jalan |
| Midas gagal | Runtime bisa membangunkan agent, tapi agent tidak dapat jawaban model |

## 7. Salah paham yang sering muncul

- **Midas itu satu model.** Bukan. Midas itu pintu masuk ke banyak model.
- **Playdev itu alat uji QA.** Bukan. Playdev hanya tempat mesinnya jalan. Pekerjaan uji tetap di alat uji.
- **Multica itu model AI.** Bukan. Multica menyimpan tugas dan hasil. Modelnya datang dari Midas.
- **Agent error berarti Multica rusak.** Belum tentu. Penyebabnya bisa Midas, Playdev, atau kredensial alat.

## 8. Cari masalah dalam tiga menit

Mulai dari luar, lalu masuk ke dalam. Berhenti di baris pertama yang cocok dengan gejalanya.

| Gejala | Lapisan yang dicurigai | Tindakan |
| --- | --- | --- |
| Tugas tidak bergerak sama sekali | Multica atau runtime | Pastikan daemon menyala dan runtime online |
| Runtime hilang dari daftar | Labs Playdev | Buka lab dan pastikan container-nya masih hidup |
| Agent jalan tapi tidak membalas | Midas | Pastikan key dan nama model benar |
| Agent membalas tapi alatnya gagal | Jira, Squash, atau GitHub | Pastikan nama variabel benar. Baca kode status HTTP saja |
| Hasilnya aneh tapi semua layanan sehat | Instruksi atau skill | Baca ulang instruksi dan skill agent |

## 9. Aturan keamanan

1. Jangan pernah menempel key atau token ke chat, dokumen, komentar, atau repo. Sebut nama variabelnya saja.
2. Untuk mengetes key, baca kode status HTTP. Cukup `200` atau `401`. Jangan cetak nilai tokennya.
3. Jangan menyimpan data produksi atau kredensial rahasia di lab Playdev. Lab itu untuk pengembangan dan pengujian.
4. Aksi tulis ke sistem luar butuh persetujuan manusia. Agent boleh membaca data dan menulis draft. Ia harus menunggu persetujuan eksplisit sebelum mengirim komentar, mengubah status, atau membuat tiket.

## 10. Uji pemahaman gaya Feynman

Jawab pertanyaan ini tanpa membuka panduan. Kalau kamu bisa menjawab kelimanya, berarti kamu sudah paham.

1. Dalam satu kalimat, apa tugas tiap lapisan?
2. Di mana tugas menunggu setelah kamu membuatnya?
3. Apa bedanya Instance dan App?
4. Lapisan mana yang memanggil Midas?
5. Kalau agent memberi jawaban kosong, lapisan mana yang dicek dulu?

Jawaban:

1. Multica menyimpan tugas dan hasil, Playdev menjalankan runtime dan server, Midas menyediakan model AI.
2. Tugas menunggu di Multica. Runtime mengambilnya dari sana.
3. Instance itu sementara dan hidup selama satu sesi. App tetap di alamat yang sama.
4. Runtime memanggil Midas saat agent butuh model.
5. Cek Midas dulu. Setelah itu cek runtime dan workspace.

Coba tulis ulang dengan bahasamu sendiri:

> Multica tempat orang menulis tugas dan membaca hasil. Runtime di Playdev menjalankan agent yang mengerjakan tugas itu. Midas membuat agent bisa memakai banyak model AI lewat satu key. Tugas bergerak dari Multica ke Playdev, agent berpikir dengan Midas, lalu hasilnya kembali ke Multica untuk ditinjau orang.
