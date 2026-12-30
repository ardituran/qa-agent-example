# Contoh prompt: requirement jadi test case

Prompt ini bisa kamu tulis di issue Multica atau kirim langsung ke agent.

```markdown
Tujuan      : Ubah requirement fiktif "Pembatalan Pesanan" jadi draft test case.
Input       : examples/order-cancellation/requirement-id.md
Tingkat risiko: high, karena fitur ini menyentuh status pesanan, pengembalian dana, dan stok.
Cakupan     : Buat test case untuk AC-01 sampai AC-04. Jangan buat test case untuk
              aturan voucher sebelum ada yang menjawab pertanyaannya.
Output      : Daftar test case, peta acceptance criterion, dan daftar pertanyaan terbuka.
Definisi selesai : Semua acceptance criterion bisa diuji. Minimal ada satu test case
              positif dan satu negatif untuk pembatalan dan pengembalian dana.
Batasan     : Jangan mengeksekusi test case. Jangan mengarang data. Tandai asumsi.
```

Di Multica, prompt seperti ini ditulis di badan issue. Setelah issue di-assign ke agent, hasilnya muncul sebagai komentar di issue yang sama.

Versi bahasa Inggris sederhana: [requirement-to-test-cases.md](requirement-to-test-cases.md).
