"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const namaKaryawan = "Andi";
const jamMasukKerja = 8;
const sudahAbsen = true;
console.log(namaKaryawan, jamMasukKerja, sudahAbsen);
const dataKehadiran = [
    { karyawan: { id: 1, nama: "Andi", jabatan: "Operator" }, hari: "Senin", shift: "Pagi", jamMasuk: 8, jamKeluar: 17 },
    { karyawan: { id: 2, nama: "Budi", jabatan: "Operator" }, hari: "Senin", shift: "Pagi", jamMasuk: 8, jamKeluar: 16 },
    { karyawan: { id: 3, nama: "Citra", jabatan: "Supervisor" }, hari: "Senin", shift: "Sore", jamMasuk: 13, jamKeluar: 21 },
    { karyawan: { id: 4, nama: "Dodi", jabatan: "Operator" }, hari: "Senin", shift: "Malam", jamMasuk: 21, jamKeluar: 5 },
];
function hitungDurasi(jamMasuk, jamKeluar) {
    if (jamKeluar >= jamMasuk) {
        return jamKeluar - jamMasuk;
    }
    return jamKeluar + 24 - jamMasuk;
}
function formatBaris(k) {
    const durasi = hitungDurasi(k.jamMasuk, k.jamKeluar);
    return `${k.karyawan.nama} — ${k.hari} — ${k.shift} — ${durasi} jam`;
}
for (const k of dataKehadiran) {
    console.log(formatBaris(k));
}
const totalJam = dataKehadiran.reduce((total, k) => total + hitungDurasi(k.jamMasuk, k.jamKeluar), 0);
console.log(`Total jam kerja: ${totalJam} jam`);
//# sourceMappingURL=absensi.js.map