function ambilData(nama, tunda) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(`Data ${nama} selesai dalam ${tunda} ms`);
    }, tunda);
  });
}
function ambilProfil(id) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (id === "andi") {
        resolve({ id: "andi", nama: "Andi", shift: "Pagi" });
      } else {
        reject(new Error("Karyawan tidak ditemukan"));
      }
    }, 100);
  });
}
async function main() {
  console.log("Mulai mengambil data...");

  const hasil = await Promise.all([
    ambilData("absensi", 300),
    ambilData("jadwal", 100),
    ambilData("karyawan", 200),
    ambilData("gaji", 150),
  ]);
  console.log(hasil);

  try {
    const profil = await ambilProfil("andi");
    console.log(profil);
    const gagal = await ambilProfil("tidakada");
    console.log(gagal);
  } catch (error) {
    console.log("Terjadi kesalahan:", error.message);
  }

  console.log("Semua proses selesai.");
}

main();
function tunggu(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function hitung() {
  console.log("Satu");
  await tunggu(500);
  console.log("Dua");
  await tunggu(500);
  console.log("Tiga");
}

hitung();
