const cekLogin = require('../middleware/cekLogin');
const express = require('express');
const router = express.Router();
const db = require('../models/db');
const { kirimError } = require('../models/helper');
const validasiLokasi = require('../middleware/validasiLokasi');
const auth = require('../middleware/auth');


router.get('/', cekLogin, (req, res) => {
  db.query('SELECT * FROM lokasi', (error, results) => {
    if (error) return kirimError(error, res, 'Lokasi');
    res.json(results);
  });
});


router.get('/:id', cekLogin, (req, res) => {
  db.query('SELECT * FROM lokasi WHERE id_lokasi = ?', [req.params.id], (error, results) => {
    if (error) return kirimError(error, res, 'Lokasi');
    if (results.length === 0) return res.status(404).json({ message: 'Lokasi not found' });
    res.json(results[0]);
  });
});

router.post('/', (req, res) => {
  const { nama_lokasi } = req.body;
  if (!nama_lokasi) return res.status(400).json({ message: 'nama_lokasi wajib diisi' });
  db.query('INSERT INTO lokasi (nama_lokasi) VALUES (?)', [nama_lokasi], (error, results) => {
    if (error) return kirimError(error, res, 'Lokasi');
    res.status(201).json({ message: 'Adding lokasi Successfully', id_lokasi: results.insertId });
  });
});

router.put('/:id', (req, res) => {
  const { nama_lokasi } = req.body;
  if (!nama_lokasi) return res.status(400).json({ message: 'nama_lokasi wajib diisi' });
  db.query('UPDATE lokasi SET nama_lokasi = ? WHERE id_lokasi = ?', [nama_lokasi, req.params.id], (error, results) => {
    if (error) return kirimError(error, res, 'Lokasi');
    if (results.affectedRows === 0) return res.status(404).json({ message: 'Lokasi not found' });
    res.json('Updating lokasi Successfully');
  });
});

router.delete('/:id', (req, res) => {
  db.query('DELETE FROM lokasi WHERE id_lokasi = ?', [req.params.id], (error, results) => {
    if (error) return kirimError(error, res, 'Lokasi');
    if (results.affectedRows === 0) return res.status(404).json({ message: 'Lokasi not found' });
    res.json({ message: 'Lokasi deleted successfully' });
  });
});

module.exports = router;
