async function ambilJadwalSalat() {
  try {
    const url =
      "https://api.aladhan.com/v1/timingsByCity/11-12-2026?city=Jakarta&country=Indonesia&method=20";
    const respon = await fetch(url);
    const json = await respon.json();
    const t = json.data.timings;
    console.log("Jadwal salat Jakarta, 11 Desember 2026:");
    console.log(
      `Subuh ${t.Fajr} | Zuhur ${t.Dhuhr} | Ashar ${t.Asr} | Magrib ${t.Maghrib} | Isya ${t.Isha}`,
    );
  } catch (error) {
    console.log("Gagal mengambil jadwal:", error.message);
  }
}
