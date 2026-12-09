const express = require('express');
const router = express.Router();
const db = require('../models/db');
const { kirimError } = require('../models/helper');

const JENIS = ['hilang', 'ditemukan'];
const STATUS = ['menunggu verifikasi', 'belum ditemukan', 'sudah ditemukan', 'dalam pencarian'];

const SELECT_LAPORAN = `
  SELECT l.id_laporan, l.id_user, u.nama AS nama_user,
         l.id_kategori, k.nama_kategori,
         l.id_lokasi, lo.nama_lokasi,
         l.nama_barang, l.jenis_laporan, l.deskripsi, l.tanggal, l.status
  FROM laporan l
  JOIN \`user\` u ON u.id_user = l.id_user
  JOIN kategori k ON k.id_kategori = l.id_kategori
  JOIN lokasi lo ON lo.id_lokasi = l.id_lokasi`;

router.get('/', (req, res) => {
  db.query(SELECT_LAPORAN + ' ORDER BY l.tanggal DESC', (error, results) => {
    if (error) return kirimError(error, res, 'Laporan');
    res.json(results);
  });
});


router.get('/:id', (req, res) => {
  db.query(SELECT_LAPORAN + ' WHERE l.id_laporan = ?', [req.params.id], (error, results) => {
    if (error) return kirimError(error, res, 'Laporan');
    if (results.length === 0) return res.status(404).json({ message: 'Laporan not found' });
    res.json(results[0]);
  });
});


router.post('/', (req, res) => {
  const { id_user, id_kategori, id_lokasi, nama_barang, jenis_laporan, deskripsi } = req.body;
  if (!id_user || !id_kategori || !id_lokasi || !nama_barang || !jenis_laporan) {
    return res.status(400).json({
      message: 'id_user, id_kategori, id_lokasi, nama_barang, dan jenis_laporan wajib diisi',
    });
  }
  if (!JENIS.includes(jenis_laporan)) {
    return res.status(400).json({ message: 'jenis_laporan harus: ' + JENIS.join(' atau ') });
  }
  db.query(
    `INSERT INTO laporan (id_user, id_kategori, id_lokasi, nama_barang, jenis_laporan, deskripsi)
     VALUES (?, ?, ?, ?, ?, ?)`,
    [id_user, id_kategori, id_lokasi, nama_barang, jenis_laporan, deskripsi || null],
    (error, results) => {
      if (error) return kirimError(error, res, 'Laporan');
      res.status(201).json({ message: 'Adding laporan Successfully', id_laporan: results.insertId });
    }
  );
});

router.put('/:id', (req, res) => {
  const { id_kategori, id_lokasi, nama_barang, jenis_laporan, deskripsi, status } = req.body;
  if (!id_kategori || !id_lokasi || !nama_barang || !jenis_laporan || !status) {
    return res.status(400).json({
      message: 'id_kategori, id_lokasi, nama_barang, jenis_laporan, dan status wajib diisi',
    });
  }
  if (!JENIS.includes(jenis_laporan)) {
    return res.status(400).json({ message: 'jenis_laporan harus: ' + JENIS.join(' atau ') });
  }
  if (!STATUS.includes(status)) {
    return res.status(400).json({ message: 'status harus salah satu dari: ' + STATUS.join(', ') });
  }
  db.query(
    `UPDATE laporan
     SET id_kategori = ?, id_lokasi = ?, nama_barang = ?, jenis_laporan = ?, deskripsi = ?, status = ?
     WHERE id_laporan = ?`,
    [id_kategori, id_lokasi, nama_barang, jenis_laporan, deskripsi || null, status, req.params.id],
    (error, results) => {
      if (error) return kirimError(error, res, 'Laporan');
      if (results.affectedRows === 0) return res.status(404).json({ message: 'Laporan not found' });
      res.json('Updating laporan Successfully');
    }
  );
});


router.delete('/:id', (req, res) => {
  db.query('DELETE FROM laporan WHERE id_laporan = ?', [req.params.id], (error, results) => {
    if (error) return kirimError(error, res, 'Laporan');
    if (results.affectedRows === 0) return res.status(404).json({ message: 'Laporan not found' });
    res.json({ message: 'Laporan deleted successfully' });
  });
});

module.exports = router;