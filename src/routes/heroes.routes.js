const { Router } = require('express');
const { personajes, ESQUEMA_HEROE } = require('../data/heroes');
const { validar, parsearId, siguienteId } = require('../utils/validar');

const router = Router();

// Busca el héroe del :id. Si el id es inválido responde 400; si no existe, 404.
// Si lo encuentra lo deja en req.heroe y sigue.
function cargarHeroe(req, res, next) {
  const id = parsearId(req.params.id);
  if (!id) return res.status(400).json({ error: 'El id debe ser un entero positivo' });

  const heroe = personajes.find((h) => h.id === id);
  if (!heroe) return res.status(404).json({ error: `No existe el héroe con id ${id}` });

  req.heroe = heroe;
  next();
}

// GET /api/heroes            -> todos
// GET /api/heroes?equipo=TVA -> filtrados por equipo
router.get('/', (req, res) => {
  const { equipo } = req.query;
  const lista = equipo
    ? personajes.filter((h) => h.equipo.toLowerCase() === String(equipo).toLowerCase())
    : personajes;
  res.json(lista);
});

// GET /api/heroes/:id
router.get('/:id', cargarHeroe, (req, res) => {
  res.json(req.heroe);
});

// POST /api/heroes -> crear (todos los campos obligatorios)
router.post('/', (req, res) => {
  const errores = validar(req.body, ESQUEMA_HEROE);
  if (errores.length) return res.status(400).json({ error: 'Datos inválidos', detalles: errores });

  const { nombre, alias, equipo, nivelPoder, vivo } = req.body;
  const nuevo = { id: siguienteId(personajes), nombre: nombre.trim(), alias: alias.trim(), equipo: equipo.trim(), nivelPoder, vivo };
  personajes.push(nuevo);
  res.status(201).json(nuevo);
});

// PUT /api/heroes/:id -> reemplazo completo (todos los campos obligatorios)
router.put('/:id', cargarHeroe, (req, res) => {
  const errores = validar(req.body, ESQUEMA_HEROE);
  if (errores.length) return res.status(400).json({ error: 'Datos inválidos', detalles: errores });

  const { nombre, alias, equipo, nivelPoder, vivo } = req.body;
  Object.assign(req.heroe, { nombre: nombre.trim(), alias: alias.trim(), equipo: equipo.trim(), nivelPoder, vivo });
  res.json(req.heroe);
});

// PATCH /api/heroes/:id -> actualización parcial (solo los campos enviados)
router.patch('/:id', cargarHeroe, (req, res) => {
  const errores = validar(req.body, ESQUEMA_HEROE, { parcial: true });
  if (errores.length) return res.status(400).json({ error: 'Datos inválidos', detalles: errores });

  Object.assign(req.heroe, req.body);
  res.json(req.heroe);
});

module.exports = router;