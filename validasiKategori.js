module.exports = (req, res, next) => {
  const { nama_kategori } = req.body;

  if (!nama_kategori || nama_kategori.trim() === '') {
    return res.status(400).json({
      message: "Nama kategori wajib diisi"
    });
  }
  next();
};
