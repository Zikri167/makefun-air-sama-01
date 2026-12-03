// Jawaban satu baris untuk pertanyaan apakah semua air sama.
// Keluaran ditulis apa adanya, tanpa baris baru di ujung berkas.
import { mkdirSync, writeFileSync } from "node:fs";

const baris =
  "Tidak — air infus di RS nilainya nyawa, air di gelas cuma pelepas haus; sama-sama bening, beda jauh urgensinya.";

const jumlahKarakter = [...baris].length;
if (jumlahKarakter < 1 || jumlahKarakter > 140) {
  throw new Error("panjang jawaban harus 1 sampai 140 karakter");
}
if (baris !== baris.trim() || baris.includes("\n") || baris.includes("\r")) {
  throw new Error("jawaban harus satu baris bersih tanpa spasi tepi");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", baris, "utf8");
