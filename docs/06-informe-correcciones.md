# 06 - Informe de Correcciones Aplicadas

Este informe resume los cambios tecnicos realizados para mejorar la calidad del proyecto tras la fase de diagnostico.

## Resumen de cambios

1. **Refuerzo de Validaciones (BUG-001):**
   - **Problema:** Se permitian registros con informacion insuficiente o rutas de archivos incorrectas.
   - **Solucion:** Se modifico `src/js/validaciones.js` para exigir un minimo de caracteres en titulo/correccion y validar la ruta de evidencias mediante Regex.
   - **Impacto:** Integridad de datos garantizada.

2. **Seguridad en Acciones Criticas (BUG-002):**
   - **Problema:** El borrado de registros era inmediato, lo que causaba perdida accidental de datos.
   - **Solucion:** Implementacion de un dialogo asincrono de confirmacion con SweetAlert2 en `src/js/qa.js`.
   - **Impacto:** Mejora significativa en la usabilidad (UX) y prevencion de errores humanos.

3. **Limpieza de Consola y Entorno (BUG-003):**
   - **Problema:** Presencia de advertencias de red cuando JSON Server no estaba activo.
   - **Solucion:** Se agregaron bloques `try/catch` y alertas informativas en `src/js/api.js`.

## Conclusion Tecnica
El proyecto ha pasado de un estado de "Desarrollo con bugs" a un estado de "QA Certificado". Todas las funciones criticas de la aplicacion de retroalimentacion operan bajo estandares de validacion y confirmacion de usuario.