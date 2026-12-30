# Requirement fiktif: pembeli membatalkan pesanan

Dokumen ini hanya contoh. Semua nama, nominal, dan aturan di sini fiktif.

Versi bahasa Inggris sederhana: [requirement.md](requirement.md).

## Konteks

Sebuah toko online punya fitur pembatalan pesanan. Pembeli membuka detail pesanan, lalu menekan tombol **Batalkan Pesanan** selama status pesanan masih memungkinkan.

## Acceptance criteria

- **AC-01** Pembeli bisa membatalkan pesanan berstatus **Menunggu Pembayaran**. Status pesanan berubah jadi **Dibatalkan** dan stok produk tersedia lagi.
- **AC-02** Pembeli tidak bisa membatalkan pesanan berstatus **Dikirim**. Tombol batal tidak aktif dan pembeli melihat pesan bahwa pesanan sedang dikirim.
- **AC-03** Untuk pesanan berstatus **Sudah Dibayar**, pembatalan mengembalikan dana penuh ke metode pembayaran asal paling lambat 24 jam setelah pembatalan berhasil.
- **AC-04** Setelah pesanan dibatalkan, pembeli tidak bisa meminta pembatalan kedua untuk pesanan yang sama.

## Butir yang belum jelas

- Apakah toko mengembalikan voucher yang sudah dipakai ke akun pembeli? Aturannya belum ada.
- Apakah pembeli bisa membatalkan sebagian produk dalam satu pesanan? Aturannya belum ada.
