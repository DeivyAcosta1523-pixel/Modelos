const express = require('express');
const pqrsRoutes = require('./routes/pqrsRoutes');

const app = express();
const PORT = 3000;

app.use(express.json());

app.get('/', (req, res) => {
  res.json({ mensaje: 'API PQRS funcionando', endpoints: '/pqrs' });
});

app.use('/pqrs', pqrsRoutes);

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Servidor corriendo en http://10.5.225.156:${PORT}`);
});
