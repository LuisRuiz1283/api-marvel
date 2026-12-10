const { Router } = require('express');
const { misiones, ESQUEMA_MISION } = require('../data/misiones');
const { personajes } = require('../data/heroes');
const { validar, parsearId, siguienteId } = require('../utils/validar');

const router = Router();

function cargarMision(req, res, next) {
  const id = parsearId(req.params.id);
  if (!id) return res.status(400).json({ error: 'El id debe ser un entero positivo' });

  const mision = misiones.find((m) => m.id === id);
  if (!mision) return res.status(404).json({ error: `No existe la misión con id ${id}` });

  req.mision = mision;
  next();
}

// GET /api/misiones
router.get('/', (req, res) => {
  res.json(misiones);
});

// GET /api/misiones/:id -> incluye los datos completos de los héroes asignados
router.get('/:id', cargarMision, (req, res) => {
  const heroes = personajes.filter((h) => req.mision.heroesAsignados.includes(h.id));
  res.json({ ...req.mision, heroes });
});

// POST /api/misiones -> crear
router.post('/', (req, res) => {
  const errores = validar(req.body, ESQUEMA_MISION);
  if (errores.length) return res.status(400).json({ error: 'Datos inválidos', detalles: errores });

  const { titulo, ubicacion, riesgo, estado = 'pendiente' } = req.body;
  const nueva = { id: siguienteId(misiones), titulo: titulo.trim(), ubicacion: ubicacion.trim(), riesgo, estado, heroesAsignados: [] };
  misiones.push(nueva);
  res.status(201).json(nueva);
});

// PATCH /api/misiones/:id -> cambiar título, ubicación, riesgo o estado
router.patch('/:id', cargarMision, (req, res) => {
  const errores = validar(req.body, ESQUEMA_MISION, { parcial: true });
  if (errores.length) return res.status(400).json({ error: 'Datos inválidos', detalles: errores });

  Object.assign(req.mision, req.body);
  res.json(req.mision);
});

// POST /api/misiones/:id/asignar  body: { "heroes": [1, 2, 4] }
// Es el "despliegue" que confirmará el panel flotante de la interfaz.
router.post('/:id/asignar', cargarMision, (req, res) => {
  const { heroes } = req.body || {};

  if (!Array.isArray(heroes) || heroes.length === 0 || !heroes.every((x) => Number.isInteger(x) && x > 0)) {
    return res.status(400).json({ error: 'Envía "heroes" como un arreglo no vacío de ids enteros' });
  }
  if (req.mision.estado === 'completada') {
    return res.status(400).json({ error: 'No se puede asignar héroes a una misión completada' });
  }

  const idsUnicos = [...new Set(heroes)];
  const inexistentes = idsUnicos.filter((id) => !personajes.some((h) => h.id === id));
  if (inexistentes.length) {
    return res.status(404).json({ error: 'Héroes inexistentes', ids: inexistentes });
  }

  const caidos = personajes.filter((h) => idsUnicos.includes(h.id) && !h.vivo).map((h) => h.alias);
  if (caidos.length) {
    return res.status(400).json({ error: 'No se puede desplegar héroes caídos', heroes: caidos });
  }

  // Agrega sin duplicar a los que ya estaban
  req.mision.heroesAsignados = [...new Set([...req.mision.heroesAsignados, ...idsUnicos])];
  if (req.mision.estado === 'pendiente') req.mision.estado = 'en curso';

  res.status(201).json({
    mensaje: `Despliegue confirmado: ${idsUnicos.length} héroe(s) en "${req.mision.titulo}"`,
    mision: req.mision,
  });
});

module.exports = router;