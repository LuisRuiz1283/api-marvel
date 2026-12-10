const misiones = [
  { id: 1, titulo: "Recuperar el Teseracto", ubicacion: "Nueva York", riesgo: "alto", estado: "pendiente", heroesAsignados: [] },
  { id: 2, titulo: "Cerrar la grieta del Multiverso", ubicacion: "Tierra-616", riesgo: "extremo", estado: "pendiente", heroesAsignados: [] },
  { id: 3, titulo: "Escoltar al Vigilante", ubicacion: "La Luna", riesgo: "medio", estado: "en curso", heroesAsignados: [1] },
  { id: 4, titulo: "Patrullar Queens", ubicacion: "Queens", riesgo: "bajo", estado: "completada", heroesAsignados: [4] },
];

const RIESGOS = ['bajo', 'medio', 'alto', 'extremo'];
const ESTADOS = ['pendiente', 'en curso', 'completada'];

const ESQUEMA_MISION = {
  titulo:    { tipo: 'texto' },
  ubicacion: { tipo: 'texto' },
  riesgo:    { tipo: 'opcion', valores: RIESGOS },
  estado:    { tipo: 'opcion', valores: ESTADOS, requerido: false }, // si no viene, queda "pendiente"
};

module.exports = { misiones, ESQUEMA_MISION, RIESGOS, ESTADOS };