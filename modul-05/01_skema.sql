CREATE TABLE karyawan (
  id SERIAL PRIMARY KEY,
  nama VARCHAR(50) NOT NULL,
  jabatan VARCHAR(50) NOT NULL
);

CREATE TABLE jadwal_shift (
  id SERIAL PRIMARY KEY,
  karyawan_id INTEGER NOT NULL REFERENCES karyawan(id),
  hari VARCHAR(10) NOT NULL,
  shift VARCHAR(10) NOT NULL,
  jam_masuk INTEGER NOT NULL,
  jam_keluar INTEGER NOT NULL
);

CREATE TABLE absensi (
  id SERIAL PRIMARY KEY,
  karyawan_id INTEGER NOT NULL REFERENCES karyawan(id),
  tanggal DATE NOT NULL,
  jam_masuk TIME,
  jam_keluar TIME,
  status VARCHAR(10) NOT NULL DEFAULT 'Hadir'
);