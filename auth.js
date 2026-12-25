module.exports = (req, res, next) => {
  const token = req.headers.token;

  if (token !== "admin123") {
    return res.status(401).json({
      message: "Anda wajib login terlebih dahulu"
    });
  }
  next();
};
