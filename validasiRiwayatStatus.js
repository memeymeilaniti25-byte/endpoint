module.exports = (req, res, next) => {
  const { id_laporan, id_admin, status_lama, status_baru } = req.body;

  if (!id_laporan || !id_admin || !status_lama || !status_baru) {
    return res.status(400).json({
      message: 'id_laporan, id_admin, status_lama, dan status_baru wajib diisi'
    });
  }
  next();
};