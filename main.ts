// Entry satu baris: kontras dua air yang sama-sama masuk ke tubuh.
// Jawaban singkatnya: tidak sama, karena fungsi dan urgensinya berbeda.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Tidak. Air infus di rumah sakit jaga nyawa, air di gelas cuma usir haus — beningnya sama, urgensinya beda jauh.";

if (line.trim().length === 0 || line.length > 140 || /[\r\n]/.test(line)) {
  throw new Error("baris entry harus satu baris berisi 1-140 karakter");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
