require('dotenv').config({ quiet: true });
const express = require('express');

// Si falta la llave, el servidor no arranca: sin ella no se pueden firmar ni verificar JWT.
if (!process.env.SECRET_KEY) {
  console.error('Falta SECRET_KEY en el archivo .env');
  process.exit(1);
}

const heroesRoutes = require('./routes/heroes.routes');
const misionesRoutes = require('./routes/misiones.routes');
const artefactosRoutes = require('./routes/artefactos.routes');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json()); // convierte el body JSON en req.body

// Ruta de prueba para saber si el servidor está vivo
app.get('/api/salud', (req, res) => {
  res.json({ estado: 'ok', hora: new Date().toISOString() });
});

app.use('/api/heroes', heroesRoutes);
app.use('/api/misiones', misionesRoutes);
app.use('/api/artefactos', artefactosRoutes);

// Cualquier ruta que no exista
app.use((req, res) => {
  res.status(404).json({ error: `Ruta no encontrada: ${req.method} ${req.originalUrl}` });
});

// Manejador de errores (JSON mal escrito en el body, errores inesperados)
app.use((err, req, res, next) => {
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ error: 'El body no es un JSON válido' });
  }
  console.error(err);
  res.status(500).json({ error: 'Error interno del servidor' });
});

app.listen(PORT, () => {
  console.log(`API del Multiverso escuchando en http://localhost:${PORT}`);
});