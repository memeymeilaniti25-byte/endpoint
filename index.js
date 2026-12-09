const idKategori = '1'; // ganti dengan id yang akan diedit
const updatedData = {
  nama_kategori: 'Elektronik & Gadget',
};

fetch(`http://localhost:3000/kategori/${idKategori}`, {
  method: 'PUT',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify(updatedData),
})
  .then((response) => response.json())
  .then((data) => console.log(data))
  .catch((error) => console.error('Error:', error));