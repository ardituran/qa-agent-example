# Contoh agent QA

Repo ini isinya dua bagian. Pertama, contoh skill agent QA lengkap dengan prompt, requirement fiktif, dan contoh hasil. Kedua, panduan cara kerja Midas, Labs Playdev, dan Labs Multica, termasuk bagaimana ketiganya saling terhubung.

Semua contoh di sini fiktif. Tidak ada data pelanggan, data kantor, atau kredensial.

Versi default ada dalam bahasa Inggris sederhana: [README.md](README.md).

## Isi repo

| Lokasi | Isi | Versi bahasa Inggris |
| --- | --- | --- |
| [docs/how-multica-works-id.md](docs/how-multica-works-id.md) | Panduan lengkap Midas, Labs Playdev, dan Labs Multica | [how-multica-works.md](docs/how-multica-works.md) |
| [skills/requirement-to-test-cases/skill-id.md](skills/requirement-to-test-cases/skill-id.md) | Contoh skill agent QA. Isinya cara mengubah requirement jadi test case yang siap ditinjau | [SKILL.md](skills/requirement-to-test-cases/SKILL.md) |
| [prompts/requirement-to-test-cases-id.md](prompts/requirement-to-test-cases-id.md) | Contoh prompt tugas untuk agent | [requirement-to-test-cases.md](prompts/requirement-to-test-cases.md) |
| [examples/order-cancellation/requirement-id.md](examples/order-cancellation/requirement-id.md) | Requirement fiktif dengan acceptance criteria | [requirement.md](examples/order-cancellation/requirement.md) |
| [examples/order-cancellation/test-cases-id.md](examples/order-cancellation/test-cases-id.md) | Contoh hasil berisi test case dan pertanyaan terbuka | [test-cases.md](examples/order-cancellation/test-cases.md) |

## Mulai dari mana

Kalau Midas, Labs Playdev, dan Labs Multica masih baru buat kamu, baca [docs/how-multica-works-id.md](docs/how-multica-works-id.md). Bagian 1 memberi gambaran singkat. Bagian 6 mengikuti satu tugas dari awal sampai selesai.

Kalau mau lihat contoh hasil agent, buka [examples/order-cancellation/test-cases-id.md](examples/order-cancellation/test-cases-id.md). Bandingkan dengan requirement fiktif di folder yang sama.

## Aturan yang saya pakai

- Manusia yang memutuskan. Agent boleh membaca requirement, menulis draft, dan mengecek duplikasi. Status akhir dan keputusan rilis tetap di tangan orang.
- Tiap test case harus terhubung ke acceptance criterion yang diwakilinya.
- Butir yang belum jelas masuk daftar pertanyaan. Jangan diubah jadi asumsi.
- Kredensial tidak pernah masuk dokumen. Sebut nama variabelnya saja, jangan nilainya.

## Penulis

Idris Ardi, QA engineer. Profil dan resume: [github.com/ardituran](https://github.com/ardituran).
