INSERT INTO karyawan (nama, jabatan) VALUES
  ('Andi', 'Operator'),
  ('Budi', 'Operator'),
  ('Citra', 'Supervisor'),
  ('Dodi', 'Operator');

INSERT INTO jadwal_shift (karyawan_id, hari, shift, jam_masuk, jam_keluar) VALUES
  (1, 'Senin', 'Pagi', 8, 17),
  (2, 'Senin', 'Pagi', 8, 16),
  (3, 'Senin', 'Sore', 13, 21),
  (4, 'Senin', 'Malam', 21, 5);

INSERT INTO absensi (karyawan_id, tanggal, jam_masuk, jam_keluar, status) VALUES
  (1, '2026-11-02', '08:00', '17:00', 'Hadir'),
  (2, '2026-11-02', '08:00', '16:00', 'Hadir'),
  (3, '2026-11-02', '13:00', '21:00', 'Hadir'),
  (4, '2026-11-02', NULL, NULL, 'Izin');
  