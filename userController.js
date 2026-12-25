const cekLogin = require('../middleware/cekLogin');
const express = require('express');
const router = express.Router();
const db = require('../models/db');
const { kirimError } = require('../models/helper');
const validasiUser = require('../middleware/validasiUser');
const auth = require('../middleware/auth');


const ROLE = ['mahasiswa', 'dosen', 'staff', 'admin'];

// GET /user  (kolom password tidak ditampilkan)
router.get('/', cekLogin, (req, res) => {
  db.query('SELECT id_user, nama, email, role FROM `user`', (error, results) => {
    if (error) return kirimError(error, res, 'User');
    res.json(results);
  });
});

// GET /user/:id
router.get('/:id', cekLogin, (req, res) => {
  db.query('SELECT id_user, nama, email, role FROM `user` WHERE id_user = ?', [req.params.id], (error, results) => {
    if (error) return kirimError(error, res, 'User');
    if (results.length === 0) return res.status(404).json({ message: 'User not found' });
    res.json(results[0]);
  });
});

// POST /user
router.post('/', (req, res) => {
  const { nama, email, password, role } = req.body;
  if (!nama || !email || !password || !role) {
    return res.status(400).json({ message: 'nama, email, password, dan role wajib diisi' });
  }
  if (!ROLE.includes(role)) {
    return res.status(400).json({ message: 'role harus salah satu dari: ' + ROLE.join(', ') });
  }
  db.query(
    'INSERT INTO `user` (nama, email, password, role) VALUES (?, ?, ?, ?)',
    [nama, email, password, role],
    (error, results) => {
      if (error) return kirimError(error, res, 'User');
      res.status(201).json({ message: 'Adding user Successfully', id_user: results.insertId });
    }
  );
});

// PUT /user/:id
router.put('/:id', (req, res) => {
  const { nama, email, password, role } = req.body;
  if (!nama || !email || !password || !role) {
    return res.status(400).json({ message: 'nama, email, password, dan role wajib diisi' });
  }
  if (!ROLE.includes(role)) {
    return res.status(400).json({ message: 'role harus salah satu dari: ' + ROLE.join(', ') });
  }
  db.query(
    'UPDATE `user` SET nama = ?, email = ?, password = ?, role = ? WHERE id_user = ?',
    [nama, email, password, role, req.params.id],
    (error, results) => {
      if (error) return kirimError(error, res, 'User');
      if (results.affectedRows === 0) return res.status(404).json({ message: 'User not found' });
      res.json('Updating user Successfully');
    }
  );
});

// DELETE /user/:id
router.delete('/:id', (req, res) => {
  db.query('DELETE FROM `user` WHERE id_user = ?', [req.params.id], (error, results) => {
    if (error) return kirimError(error, res, 'User');
    if (results.affectedRows === 0) return res.status(404).json({ message: 'User not found' });
    res.json({ message: 'User deleted successfully' });
  });
});

module.exports = router;
