module.exports = (req, res, next) => {
  const { nama, email, password, role } = req.body;

  if (!nama || !email || !password || !role) {
    return res.status(400).json({
      message: 'nama, email, password, dan role wajib diisi'
    });
  }

  if (!['mahasiswa', 'dosen', 'staff', 'admin'].includes(role)) {
    return res.status(400).json({
      message: "role harus 'mahasiswa', 'dosen', 'staff', atau 'admin'"
    });
  }

  next();
};