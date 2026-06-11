# 09 - Preguntas para defensa del proyecto

Prepara respuestas para estas preguntas antes de la exposicion final.

1. ¿Qué problema resuelve tu proyecto?
   > Resuelve la falta de estructura en el seguimiento de errores. Centraliza el registro de bugs y la retroalimentación de pares, asegurando que la calidad del software sea medible y documentada.

2. ¿Cuál es la funcionalidad principal?
   > Un sistema de gestión de QA con dashboard de métricas, registro de bugs priorizados, gestión de coevaluaciones y seguimiento de un plan de mejora técnica.

3. ¿Qué tecnologías usaste y por qué?
   > Vite (entorno rápido), JSON Server (persistencia de datos), Bootstrap (diseño responsive), SweetAlert2 (UX de alertas) y Chart.js (visualización de métricas).

4. ¿Cómo comprobaste que JSON Server funciona?
   > Verificando el inicio del puerto 3001 en terminal y visualizando los endpoints directamente en el navegador (ej: http://localhost:3001/bugs).

5. ¿Qué bug fue más importante y cómo lo corregiste?
   > El BUG-001 (Validaciones). Evitaba datos basura. Se corrigió en `src/js/validaciones.js` exigiendo un mínimo de caracteres y mostrando alertas preventivas.

6. ¿Qué evidencia demuestra que aplicaste correcciones?
   > El documento docs/03-comparacion-antes-despues.md que vincula las capturas de pantalla de los errores corregidos y la funcionalidad restaurada.

7. ¿Qué retroalimentación recibiste?
   > Se sugirió mejorar la robustez de las peticiones API. Se añadió un `.catch()` global para detectar si el servidor está caído.

8. ¿Qué mejora futura implementarias primero?
   > El Sistema de Login para garantizar la trazabilidad y seguridad de quién modifica el estado de los bugs reportados.

9. ¿Cómo mejoraste la usabilidad o la claridad del proyecto?
   > Implementando confirmaciones de borrado (BUG-002) y manteniendo una consola limpia de errores 404 para facilitar el debugging profesional.

10. ¿Qué aprendiste del proceso de QA y mejora continua?
    > Aprendí que la documentación técnica y la priorización de errores son tan importantes como escribir el código funcional inicial.
