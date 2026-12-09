const express = require('express');
const bodyParser = require('body-parser');
const kategoriController = require('./controllers/kategoriController');

const app = express();
const PORT = 3000;

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true })); // baca input dari form Postman

// Endpoint untuk kategori
app.use('/kategori', kategoriController);

// Jalankan server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});