async function ambilJadwalSalat() {
  const url =
    "https://api.aladhan.com/v1/timingsByCity/02-11-2026?city=Bandung&country=Indonesia&method=20";
  const respon = await fetch(url);
  const json = await respon.json();
  const t = json.data.timings;
  console.log("Jadwal salat Bandung, 2 November 2026:");
  console.log(
    `Subuh ${t.Fajr} | Zuhur ${t.Dhuhr} | Ashar ${t.Asr} | Magrib ${t.Maghrib} | Isya ${t.Isha}`,
  );
}

ambilJadwalSalat();
