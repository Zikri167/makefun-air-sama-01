// Entry bounty "Apakah semua air sama?" — satu baris jawaban, ditulis apa adanya
// ke /output/entry.txt tanpa newline di akhir. Deterministik: keluaran selalu sama.
import { mkdirSync, writeFileSync } from "node:fs";

// Jawaban final hasil turnamen judge: airnya sama, yang baru datang justru kita.
const answer: string =
  "Ya, sama: air di gelasmu lebih tua dari Matahari — kau yang pendatang baru, bukan dia.";

// Pastikan direktori keluaran ada, lalu tulis barisnya sebagai UTF-8.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", answer, "utf8");
