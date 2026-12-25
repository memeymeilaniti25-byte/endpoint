module.exports = (req, res, next) => {
  const { id_user, id_kategori, id_lokasi, nama_barang, jenis_laporan } = req.body;

  if (!id_user || !id_kategori || !id_lokasi || !nama_barang || !jenis_laporan) {
    return res.status(400).json({
      message: 'id_user, id_kategori, id_lokasi, nama_barang, dan jenis_laporan wajib diisi'
    });
  }

  if (!['hilang', 'ditemukan'].includes(jenis_laporan)) {
    return res.status(400).json({
      message: "jenis_laporan harus 'hilang' atau 'ditemukan'"
    });
  }

  next();
};