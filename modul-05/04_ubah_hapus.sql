UPDATE absensi
SET jam_masuk = '21:00', jam_keluar = '05:00', status = 'Hadir'
WHERE karyawan_id = 4;

INSERT INTO karyawan (nama, jabatan) VALUES ('Eka', 'Operator');
SELECT * FROM karyawan WHERE nama = 'Eka';
DELETE FROM karyawan WHERE nama = 'Eka';
SELECT COUNT(*) AS jumlah FROM karyawan;

DELETE FROM karyawan WHERE id = 1;