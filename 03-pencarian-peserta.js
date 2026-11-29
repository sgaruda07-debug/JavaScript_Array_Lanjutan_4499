// Soal 3 — Pencarian Peserta Lomba
// Materi: includes(), indexOf(), dan if...else

const pesertaLomba = [
  "Siti",
  "Nabil",
  "Yusuf",
  "Doni",
  "Faisal"
];

const namaDicari = "Siti";
// Pengujian: ubah nilai namaDicari menjadi "Raka"
// const namaDicari = "Raka";

console.log("=== PENCARIAN PESERTA LOMBA ===");

if (pesertaLomba.includes(namaDicari)) {
  const indeks = pesertaLomba.indexOf(namaDicari);

  console.log("Nama: " + namaDicari);
  console.log("Status: Terdaftar");
  console.log("Indeks: " + indeks);
  console.log("Nomor urut: " + (indeks + 1));
} else {
  console.log("Nama: " + namaDicari);
  console.log("Status: Belum terdaftar");
  console.log("Data tidak ditemukan.");
}
