// Soal 2 — Mengelola Daftar Buku Pemrograman
// Materi: indexOf() dan splice()

const daftarBuku = [
  "HTML Dasar",
  "CSS Dasar",
  "JavaScript Dasar",
  "PHP Dasar"
];

console.log("=== DAFTAR BUKU PEMROGRAMAN ===");

// 1. Tampilkan seluruh daftar buku sebelum perubahan
console.log("\nDaftar buku sebelum perubahan:");
for (let i = 0; i < daftarBuku.length; i++) {
  console.log((i + 1) + ". " + daftarBuku[i]);
}

// 2. Cari indeks buku "CSS Dasar"
const indeksCss = daftarBuku.indexOf("CSS Dasar");
console.log("\nIndeks \"CSS Dasar\": " + indeksCss);

// 3. Ganti "CSS Dasar" menjadi "CSS Modern"
if (indeksCss !== -1) {
  daftarBuku.splice(indeksCss, 1, "CSS Modern");
  console.log("\"CSS Dasar\" berhasil diganti menjadi \"CSS Modern\".");
} else {
  console.log("\"CSS Dasar\" tidak ditemukan, penggantian dibatalkan.");
}

// 4. Tambahkan "Git Dasar" tepat setelah "JavaScript Dasar"
const indeksJs = daftarBuku.indexOf("JavaScript Dasar");
if (indeksJs !== -1) {
  daftarBuku.splice(indeksJs + 1, 0, "Git Dasar");
  console.log("\"Git Dasar\" berhasil ditambahkan setelah \"JavaScript Dasar\".");
} else {
  console.log("\"JavaScript Dasar\" tidak ditemukan, penambahan dibatalkan.");
}

// 5. Hapus buku "PHP Dasar"
const indeksPhp = daftarBuku.indexOf("PHP Dasar");
if (indeksPhp !== -1) {
  daftarBuku.splice(indeksPhp, 1);
  console.log("\"PHP Dasar\" berhasil dihapus.");
} else {
  console.log("\"PHP Dasar\" tidak ditemukan, penghapusan dibatalkan.");
}

// 6. Tampilkan daftar buku setelah seluruh perubahan
console.log("\nDaftar buku setelah perubahan:");
for (let i = 0; i < daftarBuku.length; i++) {
  console.log((i + 1) + ". " + daftarBuku[i]);
}

// 7. Tampilkan jumlah buku yang tersisa
console.log("\nJumlah buku: " + daftarBuku.length);
