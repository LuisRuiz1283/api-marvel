// Valida un objeto contra un esquema simple.
// parcial=true  -> PATCH: solo se validan los campos que vengan.
// parcial=false -> POST/PUT: todos los campos requeridos deben venir.
function validar(body, esquema, { parcial = false } = {}) {
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return ['El cuerpo debe ser un objeto JSON'];
  }

  const errores = [];
  const permitidos = Object.keys(esquema);

  // 1) Campos que no existen en el esquema (incluye "id")
  for (const campo of Object.keys(body)) {
    if (!permitidos.includes(campo)) errores.push(`Campo no permitido: ${campo}`);
  }

  // 2) Tipo y rango de cada campo
  for (const [campo, regla] of Object.entries(esquema)) {
    const valor = body[campo];

    if (valor === undefined) {
      if (!parcial && regla.requerido !== false) errores.push(`Falta el campo: ${campo}`);
      continue;
    }

    switch (regla.tipo) {
      case 'texto':
        if (typeof valor !== 'string' || valor.trim() === '') {
          errores.push(`${campo} debe ser texto no vacío`);
        }
        break;
      case 'entero':
        if (!Number.isInteger(valor) || valor < regla.min || valor > regla.max) {
          errores.push(`${campo} debe ser un entero entre ${regla.min} y ${regla.max}`);
        }
        break;
      case 'booleano':
        if (typeof valor !== 'boolean') errores.push(`${campo} debe ser true o false`);
        break;
      case 'opcion':
        if (!regla.valores.includes(valor)) {
          errores.push(`${campo} debe ser uno de: ${regla.valores.join(', ')}`);
        }
        break;
    }
  }

  if (parcial && Object.keys(body).length === 0) {
    errores.push('Envía al menos un campo para actualizar');
  }

  return errores;
}

// Convierte req.params.id a número entero positivo; regresa null si no es válido.
function parsearId(valor) {
  const id = Number(valor);
  return Number.isInteger(id) && id > 0 ? id : null;
}

// Siguiente id disponible de un arreglo
function siguienteId(arreglo) {
  return arreglo.length ? Math.max(...arreglo.map((x) => x.id)) + 1 : 1;
}

module.exports = { validar, parsearId, siguienteId };