const namaKaryawan: string = "Andi";
const jamMasukKerja: number = 8;
const sudahAbsen: boolean = true;
console.log(namaKaryawan, jamMasukKerja, sudahAbsen);
interface Karyawan {
  id: number;
  nama: string;
  jabatan: string;
}

type NamaShift = "Pagi" | "Sore" | "Malam";
type StatusAbsen = "Hadir" | "Izin" | "Sakit";
interface Kehadiran {
  karyawan: Karyawan;
  hari: string;
  shift: NamaShift;
  jamMasuk: number;
  jamKeluar: number;
  status: StatusAbsen;
}

const dataKehadiran: Kehadiran[] = [
  { karyawan: { id: 1, nama: "Andi", jabatan: "Operator" }, hari: "Senin", shift: "Pagi", jamMasuk: 8, jamKeluar: 17 , status: "Hadir"},
  { karyawan: { id: 2, nama: "Budi", jabatan: "Operator" }, hari: "Senin", shift: "Pagi", jamMasuk: 8, jamKeluar: 16 , status: "Hadir"},
  { karyawan: { id: 3, nama: "Citra", jabatan: "Supervisor" }, hari: "Senin", shift: "Sore", jamMasuk: 13, jamKeluar: 21 , status: "Izin"},
  { karyawan: { id: 4, nama: "Dodi", jabatan: "Operator" }, hari: "Senin", shift: "Malam", jamMasuk: 21, jamKeluar: 5 , status: "Hadir"},
  { karyawan: { id: 5, nama: "Eka", jabatan: "Operator" }, hari: "Selasa", shift: "Malam", jamMasuk: 21, jamKeluar: 6 , status: "Hadir"},
];
function hitungDurasi(jamMasuk: number, jamKeluar: number): number {
  if (jamKeluar >= jamMasuk) {
    return jamKeluar - jamMasuk;
  }
  return jamKeluar + 24 - jamMasuk;
}

function formatBaris(k: Kehadiran): string {
  const durasi = hitungDurasi(k.jamMasuk, k.jamKeluar);
  return `${k.karyawan.nama} — ${k.hari} — ${k.shift} — ${durasi} jam`;
}

for (const k of dataKehadiran) {
  console.log(formatBaris(k));
}

const totalJam: number = dataKehadiran.reduce(
  (total, k) => total + hitungDurasi(k.jamMasuk, k.jamKeluar),
  0
);
console.log(`Total jam kerja: ${totalJam} jam`);
const yangHadir = dataKehadiran.filter((k) => k.status === "Hadir");
console.log("Yang hadir:");
for (const k of yangHadir) {
  console.log(formatBaris(k));
}
function cariKaryawan(data: Kehadiran[], nama: string): Kehadiran | undefined {
  return data.find((k) => k.karyawan.nama === nama);
}

console.log(cariKaryawan(dataKehadiran, "Citra"));
console.log(cariKaryawan(dataKehadiran, "Zahra"));