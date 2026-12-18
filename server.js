const express = require('express');
const bodyParser = require('body-parser');

const kategoriController = require('./controllers/kategoriController');
const lokasiController = require('./controllers/lokasiController');
const userController = require('./controllers/userController');
const loginController = require('./controllers/loginController');
const laporanController = require('./controllers/laporanController');
const riwayatStatusController = require('./controllers/riwayatStatusController');
const logging = require('./middleware/logging');

const app = express();
const PORT = 3000;

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true })); 
app.use(express.static('public'));  
app.use(logging);                

// Endpoint
app.use('/kategori', kategoriController);
app.use('/lokasi', lokasiController);
app.use('/user', userController);
app.use('/login', loginController);
app.use('/laporan', laporanController);
app.use('/riwayat_status', riwayatStatusController);


app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
