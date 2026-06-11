export function limpiarTexto(value) {
  return String(value || '').trim();
}

export function validarBug(formData) {
  const errores = [];

  if (limpiarTexto(formData.titulo).length < 10) {
    errores.push('El título del bug debe tener al menos 10 caracteres.');
  }

  if (!limpiarTexto(formData.area)) {
    errores.push('Selecciona el area del bug.');
  }

  if (!limpiarTexto(formData.prioridad)) {
    errores.push('Selecciona una prioridad.');
  }

  if (limpiarTexto(formData.correccion).length < 15) {
    errores.push('La explicación de la corrección debe ser más detallada (min. 15 caracteres).');
  }

  // Mejora de validación de ruta de evidencia (Reto obligatorio 1)
  const evidenciaPath = limpiarTexto(formData.evidencia);
  const regexPath = /^evidencias\/(antes|despues|consola)\/[\w-]+\.(png|jpg|jpeg)$/;
  
  if (!regexPath.test(evidenciaPath)) {
    errores.push('La ruta de evidencia debe seguir el formato: evidencias/carpeta/archivo.png');
  }

  return errores;
}

export function validarCoevaluacion(formData) {
  const errores = [];
  if (!limpiarTexto(formData.revisor)) errores.push('Escribe el nombre del revisor o equipo.');
  if (!limpiarTexto(formData.proyectoRevisado)) errores.push('Indica el proyecto revisado.');
  if (limpiarTexto(formData.fortaleza).length < 10) errores.push('La fortaleza debe ser mas especifica.');
  if (limpiarTexto(formData.mejora).length < 10) errores.push('La recomendacion de mejora debe ser mas especifica.');
  return errores;
}

export function validarMejora(formData) {
  const errores = [];
  if (!limpiarTexto(formData.titulo)) errores.push('Escribe el titulo de la mejora.');
  if (!limpiarTexto(formData.prioridad)) errores.push('Selecciona la prioridad.');
  if (limpiarTexto(formData.justificacion).length < 15) errores.push('Justifica mejor la mejora propuesta.');
  if (limpiarTexto(formData.implementacion).length < 15) errores.push('Explica como se podria implementar.');
  return errores;
}
