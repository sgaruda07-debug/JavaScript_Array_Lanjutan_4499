// Soal 1 — Mengelola Antrean Siswa
// Materi: push(), pop(), unshift(), shift(), dan length

const antreanSiswa = ["Andi", "Budi", "Citra"];

console.log("=== ANTREAN SISWA ===");

// 1. Tampilkan antrean awal beserta jumlah siswa
console.log("Antrean awal: " + antreanSiswa.join(", "));
console.log("Jumlah siswa: " + antreanSiswa.length);

// 2. Tambahkan "Deni" pada akhir antrean
antreanSiswa.push("Deni");
console.log("\nSetelah push(\"Deni\"): " + antreanSiswa.join(", "));

// 3. Tambahkan "Eka" pada awal antrean
antreanSiswa.unshift("Eka");
console.log("Setelah unshift(\"Eka\"): " + antreanSiswa.join(", "));

// 4. Hapus siswa pertama dan tampilkan namanya
const siswaPertama = antreanSiswa.shift();
console.log("\nSiswa pertama yang dihapus: " + siswaPertama);
console.log("Antrean sekarang: " + antreanSiswa.join(", "));

// 5. Hapus siswa terakhir dan tampilkan namanya
const siswaTerakhir = antreanSiswa.pop();
console.log("\nSiswa terakhir yang dihapus: " + siswaTerakhir);
console.log("Antrean sekarang: " + antreanSiswa.join(", "));

// 6. Tampilkan isi antrean akhir dan jumlah siswa yang tersisa
console.log("\n=== ANTREAN AKHIR ===");
console.log("Isi antrean: " + antreanSiswa.join(", "));
console.log("Jumlah siswa tersisa: " + antreanSiswa.length);
