function kirimError(error, res, nama) {
  console.error(`Error pada ${nama}:`, error);
  if (error.code === 'ER_ROW_IS_REFERENCED_2') {
    return res.status(409).json({ message: `${nama} masih dipakai oleh data lain` });
  }
  if (error.code === 'ER_NO_REFERENCED_ROW_2') {
    return res.status(400).json({ message: 'ID yang direferensikan tidak ditemukan' });
  }
  if (error.code === 'ER_DUP_ENTRY') {
    return res.status(409).json({ message: 'Data sudah ada (duplikat)' });
  }
  if (error.code === 'ER_DATA_TOO_LONG' || error.code === 'WARN_DATA_TRUNCATED') {
    return res.status(400).json({ message: 'Nilai salah satu field tidak valid' });
  }
  return res.status(500).json({ message: 'Internal Server Error' });
}

module.exports = { kirimError };