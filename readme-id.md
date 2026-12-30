# Contoh agent QA

Baca versi bahasa Inggris sederhana: [README.md](README.md).

Repo ini contoh publik untuk QA engineer. Isinya menunjukkan cara agent AI mengubah requirement jadi test case. Ada juga penjelasan cara Midas, Labs Playdev, dan Labs Multica bekerja bersama.

Semua contoh di repo ini fiktif. Tidak ada data pelanggan, data kantor, atau kredensial.

## Repo card

- Apa ini? Contoh kecil alur kerja agent QA dengan satu contoh skill, satu prompt, requirement fiktif, dan contoh output. Ada juga panduan Midas, Labs Playdev, dan Labs Multica.
- Untuk apa? Menunjukkan cara agent mengubah requirement jadi test case dengan jejak yang bisa diperiksa orang. Tiap acceptance criterion dipetakan ke test case, dan butir belum jelas tetap masuk daftar pertanyaan.
- Untuk siapa? QA engineer, tester, dan team lead yang ingin lihat contoh jelas agent AI di alur QA.
- Cara pakai? Baca panduannya dulu. Lalu salin skill dan prompt. Bandingkan contoh output dengan requirement fiktif.
- Butuh apa? Editor teks atau GitHub di peramban. Tidak ada skrip yang perlu dijalankan.
- Batasannya? Semua contoh fiktif. Ini contoh alur kerja, bukan alat siap pakai di lingkungan kantor.

### Pertanyaan yang sering muncul

#### Apakah data di repo ini nyata?

Tidak. Requirement dan test case-nya fiktif. Tidak ada data pelanggan, data kantor, kredensial, atau tautan internal.

#### Apa bedanya skill dan prompt di sini?

Skill berisi panduan lengkap cara agent bekerja. Prompt adalah kontrak tugas yang dikirim ke agent, misalnya di badan issue Multica.

#### File mana yang punya versi bahasa Indonesia?

Semua panduan, skill, prompt, dan contoh punya pasangan bahasa Indonesia. Tabel Docs di bawah memuat keduanya. Versi bahasa Inggris README ada di [README.md](README.md).

#### Boleh salin dan ubah skill-nya?

Boleh. Repo ini memakai lisensi MIT. Pertahankan aturan review manusia saat kamu menyesuaikan skill-nya.

#### Apakah perlu Midas, Labs Playdev, atau Labs Multica untuk membaca repo ini?

Tidak. Semua file bisa dibaca tanpa ketiganya. Panduannya menjelaskan cara ketiga lapisan tersambung.

## Docs

| Lokasi | Isi | Versi bahasa Inggris |
| --- | --- | --- |
| [docs/how-multica-works-id.md](docs/how-multica-works-id.md) | Panduan lengkap Midas, Labs Playdev, dan Labs Multica | [how-multica-works.md](docs/how-multica-works.md) |
| [skills/requirement-to-test-cases/skill-id.md](skills/requirement-to-test-cases/skill-id.md) | Contoh skill agent QA. Isinya cara mengubah requirement jadi test case yang siap ditinjau | [SKILL.md](skills/requirement-to-test-cases/SKILL.md) |
| [prompts/requirement-to-test-cases-id.md](prompts/requirement-to-test-cases-id.md) | Contoh prompt tugas untuk agent | [requirement-to-test-cases.md](prompts/requirement-to-test-cases.md) |
| [examples/order-cancellation/requirement-id.md](examples/order-cancellation/requirement-id.md) | Requirement fiktif dengan acceptance criteria | [requirement.md](examples/order-cancellation/requirement.md) |
| [examples/order-cancellation/test-cases-id.md](examples/order-cancellation/test-cases-id.md) | Contoh hasil berisi test case dan pertanyaan terbuka | [test-cases.md](examples/order-cancellation/test-cases.md) |

## Cara pakai

1. Baca bagian 1 panduan untuk gambaran singkat. Baca bagian 6 untuk satu tugas dari awal sampai selesai.
2. Buka contoh skill. Salin ke workspace agent kalau mau mencoba.
3. Tulis prompt di issue agent baru. Tambahkan requirement fiktif, lalu assign issue ke agent.
4. Bandingkan hasilnya dengan contoh output. Pastikan semua acceptance criterion punya test case, lalu tinjau pertanyaan terbuka.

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
