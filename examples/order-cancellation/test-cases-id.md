# Contoh output: test case pembatalan pesanan

Dokumen ini contoh hasil yang dibuat dari [requirement-id.md](requirement-id.md). Semua datanya fiktif.

Versi bahasa Inggris sederhana: [test-cases.md](test-cases.md).

## Ringkasan

- Acceptance criteria: 4
- Test case: 8 (HIGH: 5, MEDIUM: 2, LOW: 1)
- Test case negatif: 4
- Butir menunggu konfirmasi: 2

## Pemetaan acceptance criteria

| AC | Test case | Status cakupan |
| --- | --- | --- |
| AC-01 | TC-01, TC-02 | Tercakup |
| AC-02 | TC-03 | Tercakup |
| AC-03 | TC-04, TC-05, TC-06 | Tercakup |
| AC-04 | TC-07, TC-08 | Tercakup |

## Test case

### TC-01: Pembeli membatalkan pesanan yang belum dibayar

- AC: AC-01
- Prioritas: HIGH
- Precondition: Pembeli sudah login. Ada pesanan berstatus `Menunggu Pembayaran` dengan satu produk dan stok 5.
- Langkah:
  1. Buka detail pesanan.
  2. Tekan **Batalkan Pesanan**.
  3. Konfirmasi pembatalan.
- Hasil yang diharapkan: Status pesanan jadi `Dibatalkan`. Stok produk kembali 5. Pembeli melihat pesan bahwa pembatalan berhasil.
- Catatan: Alur utama positif.

### TC-02: Stok kembali setelah pesanan belum dibayar dibatalkan

- AC: AC-01
- Prioritas: MEDIUM
- Precondition: Stok awal produk 5. Pembeli memesan 2 produk, jadi stok tinggal 3 dan status pesanan `Menunggu Pembayaran`.
- Langkah:
  1. Batalkan pesanan.
  2. Buka halaman produk di toko.
- Hasil yang diharapkan: Stok produk kembali 5. Tidak ada stok ganda yang terbentuk.
- Catatan: Cek integritas data stok.

### TC-03: Pembeli tidak bisa membatalkan pesanan yang sudah dikirim

- AC: AC-02
- Prioritas: HIGH
- Precondition: Pembeli yang sudah login punya pesanan berstatus `Dikirim`.
- Langkah:
  1. Buka detail pesanan.
  2. Lihat tombol **Batalkan Pesanan**.
- Hasil yang diharapkan: Tombol batal tidak aktif. Pembeli melihat pesan bahwa pesanan sedang dikirim. Status pesanan tetap `Dikirim`.
- Catatan: Alur negatif.

### TC-04: Pengembalian dana penuh untuk pesanan yang sudah dibayar

- AC: AC-03
- Prioritas: HIGH
- Precondition: Ada pesanan berstatus `Sudah Dibayar` senilai Rp150.000. Pembeli membayar pakai kartu kredit.
- Langkah:
  1. Batalkan pesanan.
  2. Cek status pengembalian dana dan mutasi di metode pembayaran asal.
- Hasil yang diharapkan: Dana Rp150.000 kembali penuh ke kartu kredit asal dalam 24 jam setelah pembatalan berhasil. Status pengembalian dana tercatat selesai.
- Catatan: Mencakup AC-03. Perhatikan nominal uang dan status pesanan.

### TC-05: Dana yang dikembalikan tidak boleh kurang dari yang dibayar

- AC: AC-03
- Prioritas: HIGH
- Precondition: Ada pesanan `Sudah Dibayar` dengan diskon Rp20.000 dari harga Rp100.000. Pembeli membayar Rp80.000.
- Langkah:
  1. Batalkan pesanan.
  2. Cek nominal pengembalian dana.
- Hasil yang diharapkan: Dana yang kembali Rp80.000, sesuai yang benar-benar dibayar pembeli. Bukan Rp100.000 dan bukan Rp0.
- Catatan: Cek nominal uang.

### TC-06: Batas waktu pengembalian dana 24 jam

- AC: AC-03
- Prioritas: MEDIUM
- Precondition: Pesanan `Sudah Dibayar` dibatalkan pada 2026-01-01 pukul 10.00 WIB. WIB itu UTC+7.
- Langkah:
  1. Cek status pengembalian dana pada 2026-01-02 pukul 09.59 WIB.
  2. Cek status pengembalian dana pada 2026-01-02 pukul 10.00 WIB.
- Hasil yang diharapkan: Pengembalian dana selesai sebelum atau tepat di batas 24 jam. Statusnya tidak masih menunggu setelah batas lewat.
- Catatan: Nilai batas. Data waktunya fiktif.

### TC-07: Pembatalan kedua tidak diizinkan

- AC: AC-04
- Prioritas: HIGH
- Precondition: Ada pesanan yang statusnya sudah `Dibatalkan`.
- Langkah:
  1. Buka detail pesanan.
  2. Coba mulai pembatalan lewat tombol atau tautan langsung.
- Hasil yang diharapkan: Aksi pembatalan tidak tersedia atau ditolak. Status pesanan tetap `Dibatalkan`. Tidak ada pengembalian dana kedua.
- Catatan: Alur negatif dan integritas data.

### TC-08: Pembatalan oleh pengguna yang tidak berhak

- AC: AC-04
- Prioritas: LOW
- Precondition: Ada pesanan milik Pembeli A. Pengguna yang sedang login adalah Pembeli B.
- Langkah:
  1. Buka detail pesanan milik Pembeli A.
  2. Coba batalkan pesanan.
- Hasil yang diharapkan: Pengguna tidak bisa melihat detail atau membatalkan pesanan milik Pembeli A. Status pesanan tidak berubah.
- Catatan: Cek hak akses. Semua data fiktif.

## Butir menunggu konfirmasi

| ID | Pertanyaan | Dampak kalau jawabannya salah |
| --- | --- | --- |
| MK-01 | Apakah voucher yang sudah dipakai dikembalikan ke akun pembeli saat pesanan dibatalkan? | Menambah test case positif dan negatif untuk pengembalian voucher |
| MK-02 | Apakah pembeli bisa membatalkan sebagian produk dalam satu pesanan? | Menambah cakupan pembatalan sebagian dan perhitungan dana |

## Catatan

Test case di atas belum dieksekusi. Status akhir dan persetujuan tetap di tangan manusia.
