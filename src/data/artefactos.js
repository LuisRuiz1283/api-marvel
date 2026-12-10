const artefactos = [
  { id: 1, nombre: "Mjolnir", origen: "Asgard", nivelRiesgo: 8, portadorId: null },
  { id: 2, nombre: "Escudo de Vibranium", origen: "Wakanda", nivelRiesgo: 3, portadorId: 2 },
  { id: 3, nombre: "Ojo de Agamotto", origen: "Kamar-Taj", nivelRiesgo: 9, portadorId: null },
  { id: 4, nombre: "TemPad", origen: "TVA", nivelRiesgo: 6, portadorId: 6 },
];

const ESQUEMA_ARTEFACTO = {
  nombre:      { tipo: 'texto' },
  origen:      { tipo: 'texto' },
  nivelRiesgo: { tipo: 'entero', min: 1, max: 10 },
};

module.exports = { artefactos, ESQUEMA_ARTEFACTO };