CREATE DATABASE IF NOT EXISTS find_it_campus
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE find_it_campus;

-- 1. Tabel user
CREATE TABLE IF NOT EXISTS `user` (
    id_user INT AUTO_INCREMENT PRIMARY KEY,
    nama VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL,
    password VARCHAR(255) NOT NULL,
    `role` ENUM('mahasiswa', 'dosen', 'staff', 'admin') NOT NULL,
    UNIQUE KEY uq_user_email (email)
) ENGINE=InnoDB;

-- 2. Tabel login
CREATE TABLE IF NOT EXISTS login (
    id_login INT AUTO_INCREMENT PRIMARY KEY,
    id_user INT NOT NULL,
    last_login DATETIME NULL,
    UNIQUE KEY uq_login_user (id_user),
    CONSTRAINT fk_login_user
        FOREIGN KEY (id_user) REFERENCES `user`(id_user)
        ON UPDATE CASCADE ON DELETE CASCADE
) ENGINE=InnoDB;

-- 3. Tabel kategori
CREATE TABLE IF NOT EXISTS kategori (
    id_kategori INT AUTO_INCREMENT PRIMARY KEY,
    nama_kategori VARCHAR(100) NOT NULL
) ENGINE=InnoDB;

-- 4. Tabel lokasi
CREATE TABLE IF NOT EXISTS lokasi (
    id_lokasi INT AUTO_INCREMENT PRIMARY KEY,
    nama_lokasi VARCHAR(150) NOT NULL
) ENGINE=InnoDB;

-- 5. Tabel laporan
CREATE TABLE IF NOT EXISTS laporan (
    id_laporan INT AUTO_INCREMENT PRIMARY KEY,
    id_user INT NOT NULL,
    id_kategori INT NOT NULL,
    id_lokasi INT NOT NULL,
    nama_barang VARCHAR(100) NOT NULL,
    jenis_laporan ENUM('hilang', 'ditemukan') NOT NULL,
    deskripsi TEXT,
    tanggal DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    status ENUM(
        'menunggu verifikasi',
        'belum ditemukan',
        'sudah ditemukan',
        'dalam pencarian'
    ) NOT NULL DEFAULT 'menunggu verifikasi',
    KEY idx_laporan_user (id_user),
    KEY idx_laporan_kategori (id_kategori),
    KEY idx_laporan_lokasi (id_lokasi),
    CONSTRAINT fk_laporan_user
        FOREIGN KEY (id_user) REFERENCES `user`(id_user)
        ON UPDATE CASCADE ON DELETE RESTRICT,
    CONSTRAINT fk_laporan_kategori
        FOREIGN KEY (id_kategori) REFERENCES kategori(id_kategori)
        ON UPDATE CASCADE ON DELETE RESTRICT,
    CONSTRAINT fk_laporan_lokasi
        FOREIGN KEY (id_lokasi) REFERENCES lokasi(id_lokasi)
        ON UPDATE CASCADE ON DELETE RESTRICT
) ENGINE=InnoDB;

-- 6. Tabel riwayat_status
CREATE TABLE IF NOT EXISTS riwayat_status (
    id_riwayat INT AUTO_INCREMENT PRIMARY KEY,
    id_laporan INT NOT NULL,
    id_admin INT NOT NULL,
    status_lama VARCHAR(50) NOT NULL,
    status_baru VARCHAR(50) NOT NULL,
    catatan TEXT,
    tanggal_ubah DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    KEY idx_riwayat_laporan (id_laporan),
    KEY idx_riwayat_admin (id_admin),
    CONSTRAINT fk_riwayat_laporan
        FOREIGN KEY (id_laporan) REFERENCES laporan(id_laporan)
        ON UPDATE CASCADE ON DELETE CASCADE,
    CONSTRAINT fk_riwayat_admin
        FOREIGN KEY (id_admin) REFERENCES `user`(id_user)
        ON UPDATE CASCADE ON DELETE RESTRICT
) ENGINE=InnoDB;


---Data---
---contoh user---
INSERT INTO `user` (id_user, nama, email, password, `role`) VALUES
(1, 'Admin Find It Campus', 'admin@finditcampus.test', 'password_dummy_admin', 'admin'),
(2, 'Andi Pratama', 'andi@finditcampus.test', 'password_dummy_andi', 'mahasiswa'),
(3, 'Siti Rahma', 'siti@finditcampus.test', 'password_dummy_siti', 'mahasiswa'),
(4, 'Budi Santoso', 'budi@finditcampus.test', 'password_dummy_budi', 'dosen'),
(5, 'Rina Amelia', 'rina@finditcampus.test', 'password_dummy_rina', 'staff');

-- Contoh catatan login untuk beberapa user---
INSERT INTO login (id_login, id_user, last_login) VALUES
(1, 1, '2026-12-01 08:00:00'),
(2, 2, '2026-12-01 08:15:00'),
(3, 3, '2026-12-02 09:30:00'),
(4, 4, '2026-12-02 10:00:00');

---contoh Kategori barang---
INSERT INTO kategori (id_kategori, nama_kategori) VALUES
(1, 'Elektronik'),
(2, 'Aksesori'),
(3, 'Dokumen'),
(4, 'Alat Tulis'),
(5, 'Barang Pribadi');

---contoh Lokasi---
INSERT INTO lokasi (id_lokasi, nama_lokasi) VALUES
(1, 'Perpustakaan'),
(2, 'Kantin'),
(3, 'Gedung Kuliah A'),
(4, 'Laboratorium Komputer'),
(5, 'Area Parkir');

---Contoh laporan kehilangan dan penemuan barang---
INSERT INTO laporan
(id_laporan, id_user, id_kategori, id_lokasi, nama_barang, jenis_laporan, deskripsi, tanggal, status)
VALUES
(1, 2, 1, 4, 'Flashdisk 32 GB', 'hilang',
 'Flashdisk warna hitam tertinggal di meja laboratorium komputer.',
 '2026-12-01 09:00:00', 'dalam pencarian'),
(2, 3, 2, 2, 'Botol minum', 'hilang',
 'Botol minum warna biru tertinggal di kantin.',
 '2026-12-01 11:30:00', 'belum ditemukan'),
(3, 5, 3, 1, 'Kartu mahasiswa', 'ditemukan',
 'Kartu mahasiswa ditemukan di dekat meja baca perpustakaan.',
 '2026-12-02 08:45:00', 'menunggu verifikasi'),
(4, 4, 4, 3, 'Buku catatan', 'ditemukan',
 'Buku catatan bersampul cokelat ditemukan di ruang kelas Gedung A.',
 '2026-12-02 10:15:00', 'sudah ditemukan');

---Riwayat perubahan status yang dilakukan oleh admin---
INSERT INTO riwayat_status
(id_riwayat, id_laporan, id_admin, status_lama, status_baru, catatan, tanggal_ubah)
VALUES
(1, 1, 1, 'menunggu verifikasi', 'dalam pencarian',
 'Laporan sudah diperiksa dan diteruskan ke proses pencarian.',
 '2026-12-01 09:20:00'),
(2, 2, 1, 'menunggu verifikasi', 'belum ditemukan',
 'Laporan telah diverifikasi. Barang masih belum ditemukan.',
 '2026-12-01 12:00:00'),
(3, 4, 1, 'dalam pencarian', 'sudah ditemukan',
 'Barang telah dikonfirmasi kembali kepada pemiliknya.',
 '2026-12-02 11:00:00');
