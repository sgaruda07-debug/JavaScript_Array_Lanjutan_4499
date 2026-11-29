// Soal 4 — Pengolahan Nilai Ulangan
// Materi: for, for...of, length, dan percabangan

const nilaiUlangan = [78, 60, 95, 72, 88, 75];
const batasTuntas = 75;

// 1. Tampilkan seluruh nilai beserta nomor urut siswa (perulangan for)
console.log("=== DAFTAR NILAI ULANGAN ===");
for (let i = 0; i < nilaiUlangan.length; i++) {
  console.log("Siswa " + (i + 1) + ": " + nilaiUlangan[i]);
}

// 2-4. Periksa setiap nilai (perulangan for...of) dan hitung ketuntasan
let jumlahTuntas = 0;
let jumlahBelumTuntas = 0;

for (const nilai of nilaiUlangan) {
  if (nilai >= batasTuntas) {
    jumlahTuntas++;
  } else {
    jumlahBelumTuntas++;
  }
}

// 5-6. Tampilkan rekapitulasi
console.log("=== REKAPITULASI ===");
console.log("Jumlah Siswa: " + nilaiUlangan.length);
console.log("Jumlah Tuntas: " + jumlahTuntas);
console.log("Jumlah Belum Tuntas: " + jumlahBelumTuntas);
