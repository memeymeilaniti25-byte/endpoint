module.exports = (req, res, next) => {
  const { nama_lokasi } = req.body;

  if (!nama_lokasi || nama_lokasi.trim() === '') {
    return res.status(400).json({ message: 'Nama lokasi wajib diisi' });
  }
  next();
};