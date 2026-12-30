# Skill: requirement jadi test case

Ini contoh skill agent QA. Kamu bisa salin dan sesuaikan. Skill ini mengubah requirement jadi draft test case yang siap ditinjau orang.

Versi bahasa Inggris sederhana: [SKILL.md](SKILL.md).

## Kapan skill ini dipakai

Pakai skill ini kalau:

- ada requirement atau acceptance criteria baru yang perlu dibuatkan test case,
- tim perlu tahu apakah test case sudah mencakup semua acceptance criteria,
- ada butir yang belum jelas yang harus dipisahkan dari test case yang sudah pasti.

## Masukan yang dibutuhkan

Agent butuh lima masukan ini:

1. Tautan atau teks requirement.
2. Daftar acceptance criteria. Sertakan ID kalau ada.
3. Tingkat risiko: `high`, `medium`, atau `low`.
4. Cakupan. Sebut bagian mana yang perlu test case dan bagian mana yang ditahan.
5. Sumber pembanding, misalnya test case lama di Squash.

Kalau ada masukan yang tidak ada, tulis `Data tidak tersedia.` di laporan. Jangan menebak.

## Langkah kerja

### 1. Baca dan petakan acceptance criteria

- Tulis ulang tiap acceptance criterion jadi satu baris yang bisa diuji.
- Beri ID pelacak, misalnya `AC-01` dan `AC-02`.
- Pisahkan acceptance criteria yang nyata dari catatan placeholder.

### 2. Tandai butir yang belum jelas

- Kalau ada aturan yang ambigu atau bentrok, masukkan ke daftar `Pertanyaan terbuka`.
- Tulis satu pertanyaan yang bisa dijawab orang. Sebutkan juga akibatnya kalau jawabannya salah.
- Jangan mengubah asumsi jadi test case tanpa sumber yang bisa dibuka.

### 3. Cek duplikasi test case

- Sebut test case lama yang sudah membahas acceptance criterion yang sama.
- Kalau sudah ada, usulkan pakai ulang atau perbarui. Jangan membuat test case kembar.

### 4. Tulis test case

- Buat satu test case positif dan satu negatif untuk acceptance criterion yang menyentuh uang, pesanan, autentikasi, atau integritas data.
- Tulis precondition yang jelas, langkah yang bisa dijalankan, dan hasil yang bisa dicek tester.
- Pakai Gherkin (`Given`, `When`, `Then`) atau tabel langkah kalau tugasnya meminta itu.
- Isi prioritas `HIGH`, `MEDIUM`, atau `LOW`. Tambahkan alasan singkat.
- Cantumkan ID acceptance criterion di tiap test case.

### 5. Laporkan

Laporan harus memuat:

- jumlah acceptance criteria, jumlah test case per prioritas, dan jumlah test case negatif,
- daftar test case beserta ID, prioritas, dan ID acceptance criterion,
- daftar `Pertanyaan terbuka`,
- test case lama yang perlu diperbarui atau dihentikan, kalau ada,
- batas cakupan yang belum dikerjakan agent.

## Format test case

```markdown
### TC-01: <judul singkat>

- AC: AC-01
- Prioritas: HIGH
- Precondition: <kondisi awal>
- Langkah:
  1. <aksi>
  2. <aksi>
- Hasil yang diharapkan: <hasil yang bisa dicek tester>
- Catatan: <opsional, misalnya asumsi atau butir yang belum jelas>
```

## Batasan

- Jangan mengeksekusi test case di aplikasi.
- Jangan mengubah test case lama tanpa persetujuan.
- Jangan mengisi status `Approved` tanpa keputusan reviewer atau orang.
- Jangan mengarang data. Tulis `Data tidak tersedia.` kalau datanya tidak ada.
- Jangan menulis kredensial atau tautan internal di hasil.
