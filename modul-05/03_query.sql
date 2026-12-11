SELECT nama, jabatan FROM karyawan WHERE jabatan = 'Operator';

SELECT * FROM jadwal_shift ORDER BY jam_masuk, id;

SELECT k.nama, j.hari, j.shift, j.jam_masuk, j.jam_keluar
FROM jadwal_shift AS j
JOIN karyawan AS k ON k.id = j.karyawan_id
ORDER BY j.jam_masuk, k.id;

SELECT k.nama, a.tanggal, a.jam_masuk, a.jam_keluar, a.status
FROM absensi AS a
JOIN karyawan AS k ON k.id = a.karyawan_id
ORDER BY k.id;