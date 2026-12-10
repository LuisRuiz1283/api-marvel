const { Router } = require('express');
const { artefactos, ESQUEMA_ARTEFACTO } = require('../data/artefactos');
const { personajes } = require('../data/heroes');
const { validar, parsearId, siguienteId } = require('../utils/validar');

const router = Router();

function cargarArtefacto(req, res, next) {
  const id = parsearId(req.params.id);
  if (!id) return res.status(400).json({ error: 'El id debe ser un entero positivo' });

  const artefacto = artefactos.find((a) => a.id === id);
  if (!artefacto) return res.status(404).json({ error: `No existe el artefacto con id ${id}` });

  req.artefacto = artefacto;
  next();
}

// GET /api/artefactos
router.get('/', (req, res) => {
  res.json(artefactos);
});

// GET /api/artefactos/:id
router.get('/:id', cargarArtefacto, (req, res) => {
  const portador = personajes.find((h) => h.id === req.artefacto.portadorId) || null;
  res.json({ ...req.artefacto, portador });
});

// POST /api/artefactos -> crear (nace sin portador)
router.post('/', (req, res) => {
  const errores = validar(req.body, ESQUEMA_ARTEFACTO);
  if (errores.length) return res.status(400).json({ error: 'Datos inválidos', detalles: errores });

  const { nombre, origen, nivelRiesgo } = req.body;
  const nuevo = { id: siguienteId(artefactos), nombre: nombre.trim(), origen: origen.trim(), nivelRiesgo, portadorId: null };
  artefactos.push(nuevo);
  res.status(201).json(nuevo);
});

// PATCH /api/artefactos/:id/asignar  body: { "heroeId": 3 }  (o null para dejarlo sin portador)
router.patch('/:id/asignar', cargarArtefacto, (req, res) => {
  const { heroeId } = req.body || {};

  if (heroeId === null) {
    req.artefacto.portadorId = null;
    return res.json({ mensaje: 'Artefacto liberado', artefacto: req.artefacto });
  }
  if (!Number.isInteger(heroeId) || heroeId < 1) {
    return res.status(400).json({ error: 'Envía "heroeId" como entero positivo (o null para liberarlo)' });
  }

  const heroe = personajes.find((h) => h.id === heroeId);
  if (!heroe) return res.status(404).json({ error: `No existe el héroe con id ${heroeId}` });
  if (!heroe.vivo) return res.status(400).json({ error: `${heroe.alias} está caído y no puede portar artefactos` });

  req.artefacto.portadorId = heroe.id;
  res.json({ mensaje: `${req.artefacto.nombre} asignado a ${heroe.alias}`, artefacto: req.artefacto });
});

module.exports = router;