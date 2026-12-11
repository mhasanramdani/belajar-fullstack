const kehadiran = [
  { nama: "Andi", hari: "Senin", shift: "Pagi", jamMasuk: 8, jamKeluar: 17 },
  { nama: "Budi", hari: "Senin", shift: "Pagi", jamMasuk: 8, jamKeluar: 16 },
  { nama: "Citra", hari: "Senin", shift: "Sore", jamMasuk: 13, jamKeluar: 21 },
  { nama: "Dodi", hari: "Senin", shift: "Malam", jamMasuk: 21, jamKeluar: 5 },
  { nama: "Andi", hari: "Selasa", shift: "Pagi", jamMasuk: 8, jamKeluar: 18 },
  { nama: "Citra", hari: "Selasa", shift: "Sore", jamMasuk: 13, jamKeluar: 21 },
  { nama: "Eka", hari: "Selasa", shift: "Malam", jamMasuk: 21, jamKeluar: 6 },
  { nama: "Budi", hari: "Rabu", shift: "Pagi", jamMasuk: 8, jamKeluar: 16 },
  { nama: "Dodi", hari: "Rabu", shift: "Malam", jamMasuk: 21, jamKeluar: 5 },
];

function hitungDurasi(jamMasuk, jamKeluar) {
  if (jamKeluar >= jamMasuk) {
    return jamKeluar - jamMasuk;
  }
  return jamKeluar + 24 - jamMasuk;
}

console.log(hitungDurasi(8, 17));
console.log(hitungDurasi(21, 5));

const lengkap = kehadiran.map((k) => ({
  ...k,
  durasi: hitungDurasi(k.jamMasuk, k.jamKeluar),
}));
console.log(lengkap);

function formatBaris(k) {
  return `${k.nama} — ${k.hari} — ${k.shift} — ${k.durasi} jam`;
}
console.log(formatBaris(lengkap[0]));
const citra = lengkap.find((k) => k.nama === "Citra");
console.log(citra);

const terlama = [...lengkap].sort((a, b) => b.durasi - a.durasi);
console.log(terlama[0].nama, terlama[0].durasi);
const adaLembur = lengkap.some((k) => k.durasi > 9);
const semuaDiBawah12 = lengkap.every((k) => k.durasi <= 12);
console.log(adaLembur, semuaDiBawah12);
const perShift = lengkap.reduce((hasil, k) => {
  if (!hasil[k.shift]) {
    hasil[k.shift] = [];
  }
  hasil[k.shift].push(k.nama);
  return hasil;
}, {});
console.log(perShift);
const totalPerShift = lengkap.reduce((hasil, k) => {
  hasil[k.shift] = (hasil[k.shift] || 0) + k.durasi;
  return hasil;
}, {});
console.log(totalPerShift);
console.log(Object.entries(totalPerShift));

function totalJamKaryawan(data, nama) {
  return data
    .filter((k) => k.nama === nama)
    .reduce((total, k) => total + k.durasi, 0);
}
console.log(totalJamKaryawan(lengkap, "Andi"));
const laporanMalam = lengkap
  .filter((k) => k.shift === "Malam")
  .map(formatBaris);
console.log(laporanMalam);
const zahra = lengkap.find((k) => k.nama === "Zahra");
console.log(zahra);
