const express = require('express');
const router = express.Router();
const db = require('../models/db');
const { kirimError } = require('../models/helper');


router.get('/', (req, res) => {
  db.query('SELECT * FROM login', (error, results) => {
    if (error) return kirimError(error, res, 'Login');
    res.json(results);
  });
});


router.get('/:id', (req, res) => {
  db.query('SELECT * FROM login WHERE id_login = ?', [req.params.id], (error, results) => {
    if (error) return kirimError(error, res, 'Login');
    if (results.length === 0) return res.status(404).json({ message: 'Login not found' });
    res.json(results[0]);
  });
});


router.post('/', (req, res) => {
  const { id_user, last_login } = req.body;
  if (!id_user) return res.status(400).json({ message: 'id_user wajib diisi' });
  const waktu = last_login || new Date();
  db.query('INSERT INTO login (id_user, last_login) VALUES (?, ?)', [id_user, waktu], (error, results) => {
    if (error) return kirimError(error, res, 'Login');
    res.status(201).json({ message: 'Adding login Successfully', id_login: results.insertId });
  });
});


router.put('/:id', (req, res) => {
  const { id_user, last_login } = req.body;
  if (!id_user) return res.status(400).json({ message: 'id_user wajib diisi' });
  const waktu = last_login || new Date();
  db.query(
    'UPDATE login SET id_user = ?, last_login = ? WHERE id_login = ?',
    [id_user, waktu, req.params.id],
    (error, results) => {
      if (error) return kirimError(error, res, 'Login');
      if (results.affectedRows === 0) return res.status(404).json({ message: 'Login not found' });
      res.json('Updating login Successfully');
    }
  );
});


router.delete('/:id', (req, res) => {
  db.query('DELETE FROM login WHERE id_login = ?', [req.params.id], (error, results) => {
    if (error) return kirimError(error, res, 'Login');
    if (results.affectedRows === 0) return res.status(404).json({ message: 'Login not found' });
    res.json({ message: 'Login deleted successfully' });
  });
});

module.exports = router;