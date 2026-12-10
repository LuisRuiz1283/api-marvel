//BD
const personajes = [
  { id: 1, nombre: "Tony Stark", alias: "Iron man", equipo: "Avengers", nivelPoder: 90, vivo: true },
  { id: 2, nombre: "Steve Rogers", alias: "Capitan America", equipo: "Avengers", nivelPoder: 85, vivo: true },
  { id: 3, nombre: "Natasha Romanoff", alias: "Black Widow", equipo: "Avengers", nivelPoder: 70, vivo: false },
  { id: 4, nombre: "Peter Parker", alias: "Spider-man", equipo: "Avengers", nivelPoder: 85, vivo: true },
  { id: 5, nombre: "Reed Richards", alias: "Mr Fantastico", equipo: "4 Fantasticos", nivelPoder: 85, vivo: true },
  { id: 6, nombre: "Loki Laufeyson", alias: "Loki", equipo: "TVA", nivelPoder: 95, vivo: true },
];

// Reglas de cada campo que el cliente puede enviar (el id nunca se acepta en el body)
const ESQUEMA_HEROE = {
  nombre:     { tipo: 'texto' },
  alias:      { tipo: 'texto' },
  equipo:     { tipo: 'texto' },
  nivelPoder: { tipo: 'entero', min: 0, max: 100 },
  vivo:       { tipo: 'booleano' },
};

// Tu constante original, ahora derivada del esquema
const CAMPOS = Object.keys(ESQUEMA_HEROE); // ['nombre', 'alias', 'equipo', 'nivelPoder', 'vivo']

module.exports = { personajes, ESQUEMA_HEROE, CAMPOS };