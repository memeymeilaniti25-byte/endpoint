const cekLogin = require('../middleware/cekLogin');
const express = require('express');
const router = express.Router();
const db = require('../models/db');
const validasiKategori = require('../middleware/validasiKategori');
const auth = require('../middleware/auth');

// GET /kategori
router.get('/', cekLogin, (req, res) => {
  db.query('SELECT * FROM kategori', (error, results) => {
    if (error) {
      console.error('Error fetching kategori:', error);
      res.status(500).json({ message: 'Internal Server Error' });
    } else {
      res.json(results);
    }
  });
});

// GET /kategori/:id
router.get('/:id', cekLogin, (req, res) => {
  const idKategori = req.params.id;
  db.query('SELECT * FROM kategori WHERE id_kategori = ?', [idKategori], (error, results) => {
    if (error) {
      console.error('Error fetching kategori:', error);
      res.status(500).json({ message: 'Internal Server Error' });
    } else if (results.length === 0) {
      res.status(404).json({ message: 'Kategori not found' });
    } else {
      res.json(results[0]);
    }
  });
});

// POST /kategori
router.post('/', validasiKategori, (req, res) => {
  const { nama_kategori } = req.body;

  db.query('INSERT INTO kategori (nama_kategori) VALUES (?)', [nama_kategori], (error, results) => {
    if (error) {
      console.error('Error adding kategori:', error);
      res.status(500).json({ message: 'Internal Server Error' });
    } else {
      res.status(201).json({ message: 'Adding kategori Successfully', id_kategori: results.insertId });
    }
  });
});

// PUT /kategori/:id
router.put('/:id', validasiKategori, (req, res) => {
  const idKategori = req.params.id;
  const { nama_kategori } = req.body;
  db.query(
    'UPDATE kategori SET nama_kategori = ? WHERE id_kategori = ?',
    [nama_kategori, idKategori],
    (error, results) => {
      if (error) {
        console.error('Error updating kategori:', error);
        res.status(500).json({ message: 'Internal Server Error' });
      } else if (results.affectedRows === 0) {
        res.status(404).json({ message: 'Kategori not found' });
      } else {
        res.json('Updating kategori Successfully');
      }
    }
  );
});

// DELETE /kategori/:id
router.delete('/:id', auth, (req, res) => {
  const idKategori = req.params.id;
  db.query('DELETE FROM kategori WHERE id_kategori = ?', [idKategori], (error, results) => {
    if (error) {
      console.error('Error deleting kategori:', error);
      if (error.code === 'ER_ROW_IS_REFERENCED_2') {
        res.status(409).json({ message: 'Kategori masih dipakai oleh laporan' });
      } else {
        res.status(500).json({ message: 'Internal Server Error' });
      }
    } else if (results.affectedRows === 0) {
      res.status(404).json({ message: 'Kategori not found' });
    } else {
      res.json({ message: 'Kategori deleted successfully' });
    }
  });
});

module.exports = router;
