module.exports = (req, res, next) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(401).json({ message: 'Anda wajib login terlebih dahulu' });
  }
  next();
};