# Contoh agent QA

Baca versi bahasa Inggris sederhana: [README.md](README.md).

Repo ini contoh publik untuk QA engineer. Isinya menunjukkan cara agent AI mengubah requirement jadi test case.

Semua contoh di repo ini fiktif. Tidak ada data pelanggan, data kantor, atau kredensial.

## Repo card

- Apa ini? Contoh kecil alur kerja agent QA dengan satu contoh skill, satu prompt, requirement fiktif, dan contoh output.
- Untuk apa? Menunjukkan cara agent mengubah requirement jadi test case dengan jejak yang bisa diperiksa orang. Tiap acceptance criterion dipetakan ke test case, dan butir belum jelas tetap masuk daftar pertanyaan.
- Untuk siapa? QA engineer, tester, dan team lead yang ingin lihat contoh jelas agent AI di alur QA.
- Cara pakai? Baca contoh skill dan prompt dulu. Lalu bandingkan contoh output dengan requirement fiktif.
- Butuh apa? Editor teks atau GitHub di peramban. Tidak ada skrip yang perlu dijalankan.
- Batasannya? Semua contoh fiktif. Ini contoh alur kerja, bukan alat siap pakai di lingkungan kantor.

### Pertanyaan yang sering muncul

#### Apakah data di repo ini nyata?

Tidak. Requirement dan test case-nya fiktif. Tidak ada data pelanggan, data kantor, kredensial, atau tautan internal.

#### Apa bedanya skill dan prompt di sini?

Skill berisi panduan lengkap cara agent bekerja. Prompt adalah kontrak tugas yang dikirim ke agent, misalnya di badan issue Multica.

#### File mana yang punya versi bahasa Indonesia?

Semua skill, prompt, dan contoh punya pasangan bahasa Indonesia. Tabel Docs di bawah memuat keduanya. Versi bahasa Inggris README ada di [README.md](README.md).

#### Boleh salin dan ubah skill-nya?

Boleh. Repo ini memakai lisensi MIT. Pertahankan aturan review manusia saat kamu menyesuaikan skill-nya.

## Docs

| Lokasi | Isi | Versi bahasa Inggris |
| --- | --- | --- |
| [skills/requirement-to-test-cases/skill-id.md](skills/requirement-to-test-cases/skill-id.md) | Contoh skill agent QA. Isinya cara mengubah requirement jadi test case yang siap ditinjau | [SKILL.md](skills/requirement-to-test-cases/SKILL.md) |
| [prompts/requirement-to-test-cases-id.md](prompts/requirement-to-test-cases-id.md) | Contoh prompt tugas untuk agent | [requirement-to-test-cases.md](prompts/requirement-to-test-cases.md) |
| [examples/order-cancellation/requirement-id.md](examples/order-cancellation/requirement-id.md) | Requirement fiktif dengan acceptance criteria | [requirement.md](examples/order-cancellation/requirement.md) |
| [examples/order-cancellation/test-cases-id.md](examples/order-cancellation/test-cases-id.md) | Contoh hasil berisi test case dan pertanyaan terbuka | [test-cases.md](examples/order-cancellation/test-cases.md) |

## Cara pakai

1. Buka contoh skill. Salin ke workspace agent kalau mau mencoba.
2. Tulis prompt di issue agent baru. Tambahkan requirement fiktif, lalu assign issue ke agent.
3. Bandingkan hasilnya dengan contoh output. Pastikan semua acceptance criterion punya test case, lalu tinjau pertanyaan terbuka.

## Aturan yang saya pakai

- Manusia yang memutuskan. Agent boleh membaca requirement, menulis draft, dan mencari duplikasi. Status akhir dan keputusan rilis tetap di tangan orang.
- Tiap test case harus terhubung ke acceptance criterion yang diwakilinya.
- Butir yang belum jelas masuk daftar pertanyaan. Jangan diubah jadi asumsi.
- Kredensial tidak pernah masuk dokumen. Sebut nama variabelnya saja, jangan nilainya.

## Batasan

- Semua nama, nominal, tanggal, dan aturan di contoh fiktif.
- Repo ini tidak berisi platform agent yang bisa dijalankan. Isinya contoh skill, prompt, dan output.
- Test case di contoh output belum dieksekusi.

## Lisensi

MIT. Lihat [LICENSE](LICENSE).

## Penulis

Idris Ardi, QA engineer. Profil GitHub: [github.com/ardituran](https://github.com/ardituran). Resume: [idris-ardi-resume](https://github.com/ardituran/idris-ardi-resume).
