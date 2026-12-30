# Catatan repo

Kartu repo, FAQ, dan daftar docs. Isinya dipindah dari [readme-id.md](../readme-id.md). Versi bahasa Inggris: [repo-card.md](repo-card.md).

## Kartu repo

- **Ini apa?** Contoh kecil alur kerja agent QA: satu contoh skill, satu prompt, requirement fiktif, dan contoh hasil. Ada juga panduan Midas, Labs Playdev, dan Labs Multica.
- **Untuk apa?** Menunjukkan cara agent mengubah requirement jadi test case dengan jejak yang bisa diperiksa orang: acceptance criteria dipetakan ke test case, butir belum jelas dicatat, bukan ditebak.
- **Cara membacanya?** Untuk contoh agent, baca [skill-id.md](../skills/requirement-to-test-cases/skill-id.md), lalu [test-cases-id.md](../examples/order-cancellation/test-cases-id.md). Untuk panduan Multica, mulai dari bagian 1 [how-multica-works-id.md](how-multica-works-id.md).
- **Butuh apa?** Editor teks atau GitHub di browser. Tidak ada skrip yang perlu dijalankan.
- **Batasannya?** Semua contoh fiktif. Tidak ada data pelanggan, data kantor, atau kredensial. Ini contoh alur kerja, bukan alat siap pakai di lingkungan kantor.

### FAQ

**Apakah data di repo ini nyata?** Tidak. Requirement dan test case-nya fiktif. Tidak ada data pelanggan, data kantor, kredensial, atau tautan internal.

**Apa bedanya skill dan prompt di sini?** Skill di [skill-id.md](../skills/requirement-to-test-cases/skill-id.md) berisi panduan lengkap cara agent bekerja. Prompt di [requirement-to-test-cases-id.md](../prompts/requirement-to-test-cases-id.md) berisi kontrak tugas yang dikirim ke agent, misalnya di badan issue Multica.

**File mana yang punya versi bahasa Inggris?** Semua panduan, skill, prompt, dan contoh punya pasangan bahasa Inggris, tercantum di tabel Docs di bawah. README bahasa Inggris ada di [README.md](../README.md).

## Docs

| Lokasi | Isi | Versi bahasa Inggris |
| --- | --- | --- |
| [how-multica-works-id.md](how-multica-works-id.md) | Panduan lengkap Midas, Labs Playdev, dan Labs Multica | [how-multica-works.md](how-multica-works.md) |
| [skill-id.md](../skills/requirement-to-test-cases/skill-id.md) | Contoh skill agent QA. Isinya cara mengubah requirement jadi test case yang siap ditinjau | [SKILL.md](../skills/requirement-to-test-cases/SKILL.md) |
| [requirement-to-test-cases-id.md](../prompts/requirement-to-test-cases-id.md) | Contoh prompt tugas untuk agent | [requirement-to-test-cases.md](../prompts/requirement-to-test-cases.md) |
| [requirement-id.md](../examples/order-cancellation/requirement-id.md) | Requirement fiktif dengan acceptance criteria | [requirement.md](../examples/order-cancellation/requirement.md) |
| [test-cases-id.md](../examples/order-cancellation/test-cases-id.md) | Contoh hasil berisi test case dan pertanyaan terbuka | [test-cases.md](../examples/order-cancellation/test-cases.md) |
