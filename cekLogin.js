const db = require('../models/db');

module.exports = (req, res, next) => {
  // id_user boleh dikirim lewat body, query (?id_user=6), atau header
  const id_user =
    (req.body && req.body.id_user) || req.query.id_user || req.headers.id_user;

  // id_user tidak dikirim
  if (!id_user) {
    return res.status(401).json({ message: 'Anda wajib login terlebih dahulu' });
  }

  // cek apakah user masih tercatat di tabel login
  db.query('SELECT id_login FROM login WHERE id_user = ?', [id_user], (error, results) => {
    if (error) {
      console.error('Error cek login:', error);
      return res.status(500).json({ message: 'Internal Server Error' });
    }

    // user sudah logout atau belum pernah login
    if (results.length === 0) {
      return res.status(401).json({ message: 'Anda wajib login terlebih dahulu' });
    }

    next();
  });
};