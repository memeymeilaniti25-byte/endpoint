const express = require('express');
const router = express.Router();
const db = require('../models/db');
const { kirimError } = require('../models/helper');
const validasiLogin = require('../middleware/validasiLogin');
const cekLogin = require('../middleware/cekLogin');


router.get('/', cekLogin, (req, res) => {
  db.query('SELECT * FROM login', (error, results) => {
    if (error) return kirimError(error, res, 'Login');
    res.json(results);
  });
});


router.get('/:id', cekLogin, (req, res) => {
  db.query('SELECT * FROM login WHERE id_login = ?', [req.params.id], (error, results) => {
    if (error) return kirimError(error, res, 'Login');
    if (results.length === 0) return res.status(404).json({ message: 'Login not found' });
    res.json(results[0]);
  });
});


// POST /api/login
router.post('/', validasiLogin, (req, res) => {
  const { email, password } = req.body;

  db.query(
    'SELECT id_user, nama, email, `role` FROM `user` WHERE email = ? AND password = ?',
    [email, password],
    (error, results) => {
      if (error) {
        console.error('Error login:', error);
        return res.status(500).json({ message: 'Internal Server Error' });
      }

      // email atau password salah
      if (results.length === 0) {
        return res.status(401).json({ message: 'Email atau password salah' });
      }

      const user = results[0];

      // catat waktu login (tidak error walau user sudah pernah login)
      db.query(
        'INSERT INTO login (id_user, last_login) VALUES (?, NOW()) ON DUPLICATE KEY UPDATE last_login = NOW()',
        [user.id_user],
        (err) => {
          if (err) {
            console.error('Error mencatat login:', err);
            return res.status(500).json({ message: 'Internal Server Error' });
          }
          res.status(200).json({ message: 'Login berhasil', user });
        }
      );
    }
  );
});


// POST /api/login/logout
router.post('/logout', (req, res) => {
  const { id_user } = req.body;

  // id_user tidak dikirim
  if (!id_user) {
    return res.status(401).json({ message: 'Anda wajib login terlebih dahulu' });
  }

  db.query('DELETE FROM login WHERE id_user = ?', [id_user], (error, results) => {
    if (error) {
      console.error('Error logout:', error);
      return res.status(500).json({ message: 'Internal Server Error' });
    }

    // user belum login (tidak ada barisnya di tabel login)
    if (results.affectedRows === 0) {
      return res.status(401).json({ message: 'Anda belum login' });
    }

    res.status(200).json({ message: 'Logout berhasil' });
  });
});

module.exports = router;
