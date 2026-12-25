const cekLogin = require('../middleware/cekLogin');
const express = require('express');
const router = express.Router();
const db = require('../models/db');
const { kirimError } = require('../models/helper');
const validasiRiwayatStatus = require('../middleware/validasiRiwayatStatus');
const auth = require('../middleware/auth');


router.get('/', cekLogin,(req, res) => {
  db.query('SELECT * FROM riwayat_status ORDER BY tanggal_ubah DESC', (error, results) => {
    if (error) return kirimError(error, res, 'Riwayat status');
    res.json(results);
  });
});


router.get('/:id', cekLogin, (req, res) => {
  db.query('SELECT * FROM riwayat_status WHERE id_riwayat = ?', [req.params.id], (error, results) => {
    if (error) return kirimError(error, res, 'Riwayat status');
    if (results.length === 0) return res.status(404).json({ message: 'Riwayat status not found' });
    res.json(results[0]);
  });
});


router.post('/', (req, res) => {
  const { id_laporan, id_admin, status_lama, status_baru, catatan } = req.body;
  if (!id_laporan || !id_admin || !status_lama || !status_baru) {
    return res.status(400).json({
      message: 'id_laporan, id_admin, status_lama, dan status_baru wajib diisi',
    });
  }
  db.query(
    `INSERT INTO riwayat_status (id_laporan, id_admin, status_lama, status_baru, catatan)
     VALUES (?, ?, ?, ?, ?)`,
    [id_laporan, id_admin, status_lama, status_baru, catatan || null],
    (error, results) => {
      if (error) return kirimError(error, res, 'Riwayat status');
      res.status(201).json({ message: 'Adding riwayat status Successfully', id_riwayat: results.insertId });
    }
  );
});


router.put('/:id', (req, res) => {
  const { status_lama, status_baru, catatan } = req.body;
  if (!status_lama || !status_baru) {
    return res.status(400).json({ message: 'status_lama dan status_baru wajib diisi' });
  }
  db.query(
    'UPDATE riwayat_status SET status_lama = ?, status_baru = ?, catatan = ? WHERE id_riwayat = ?',
    [status_lama, status_baru, catatan || null, req.params.id],
    (error, results) => {
      if (error) return kirimError(error, res, 'Riwayat status');
      if (results.affectedRows === 0) return res.status(404).json({ message: 'Riwayat status not found' });
      res.json('Updating riwayat status Successfully');
    }
  );
});

router.delete('/:id', (req, res) => {
  db.query('DELETE FROM riwayat_status WHERE id_riwayat = ?', [req.params.id], (error, results) => {
    if (error) return kirimError(error, res, 'Riwayat status');
    if (results.affectedRows === 0) return res.status(404).json({ message: 'Riwayat status not found' });
    res.json({ message: 'Riwayat status deleted successfully' });
  });
});

module.exports = router;
