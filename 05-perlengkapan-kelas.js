// Soal 5 — Sistem Pengelolaan Perlengkapan Kelas
// Materi: integrasi operasi Array, pencarian, perulangan, dan validasi data

const daftarBarang = [
  "Buku Tulis",
  "Pensil",
  "Penghapus",
  "Spidol"
];

const barangBaru = "Pulpen";
const barangDicari = "Penghapus";
const barangDihapus = "Spidol";

// Pengujian tambahan: ubah nilai variabel secara bergantian
// barangBaru    = ""          -> Penambahan ditolak
// barangDicari  = "Laptop"    -> Barang tidak ditemukan
// barangDihapus = "Monitor"   -> Penghapusan ditolak
// Pengujian Array kosong: const daftarBarang = [];

// ===== Tahap 1 — Menampilkan data awal =====
console.log("=== PENGELOLAAN PERLENGKAPAN KELAS ===");

if (daftarBarang.length === 0) {
  console.log("Daftar barang kosong.");
} else {
  for (let i = 0; i < daftarBarang.length; i++) {
    console.log((i + 1) + ". " + daftarBarang[i]);
  }
}
console.log("Jumlah barang awal: " + daftarBarang.length);

// ===== Tahap 2 — Menambahkan barang =====
console.log("\n[Tambah Barang]");
if (barangBaru.trim() !== "") {
  daftarBarang.push(barangBaru);
  console.log(barangBaru + " berhasil ditambahkan.");
} else {
  console.log("Penambahan ditolak: nama barang tidak boleh kosong.");
}

// ===== Tahap 3 — Mencari barang =====
console.log("\n[Pencarian Barang]");
if (daftarBarang.includes(barangDicari)) {
  const indeksDicari = daftarBarang.indexOf(barangDicari);
  console.log(barangDicari + " ditemukan pada indeks " + indeksDicari + ".");
} else {
  console.log(barangDicari + " tidak ditemukan: barang tidak tersedia.");
}

// ===== Tahap 4 — Menghapus barang =====
console.log("\n[Hapus Barang]");
const indeksHapus = daftarBarang.indexOf(barangDihapus);
if (indeksHapus !== -1) {
  daftarBarang.splice(indeksHapus, 1);
  console.log(barangDihapus + " berhasil dihapus.");
} else {
  console.log("Penghapusan ditolak: " + barangDihapus + " tidak dapat dihapus karena tidak ditemukan.");
}

// ===== Tahap 5 — Menampilkan hasil akhir =====
console.log("\n=== DAFTAR BARANG TERBARU ===");
if (daftarBarang.length === 0) {
  console.log("Daftar barang kosong.");
} else {
  for (let i = 0; i < daftarBarang.length; i++) {
    console.log((i + 1) + ". " + daftarBarang[i]);
  }
}

console.log("\nTotal barang: " + daftarBarang.length);
