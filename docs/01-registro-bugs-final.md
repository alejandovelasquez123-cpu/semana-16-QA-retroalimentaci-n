# 01 - Registro de bugs final

Completa esta tabla con los errores encontrados durante la revision QA del proyecto. No escribas solamente "error corregido". Debes explicar que paso, donde paso y como lo corregiste.

| ID | Error encontrado | Area | Prioridad | Evidencia antes | Correccion aplicada | Archivo modificado | Estado |
|---|---|---|---|---|---|---|---|
| BUG-001 | El formulario permite enviar comentarios vacíos o muy cortos (< 10 caracteres). | Validación | Alta | ![BUG-001](../evidencias/antes/bug-001.png) | Se añadió una función de validación en JS que verifica la longitud mínima y dispara una alerta. | src/js/validaciones.js | Corregido |
| BUG-002 | El botón de eliminar registro no solicita confirmación al usuario. | Usabilidad | Media | ![BUG-002](../evidencias/antes/bug-002.png) | Se integró SweetAlert2 con un diálogo de confirmación (ConfirmButton) antes de ejecutar el fetch DELETE. | src/js/qa.js | Corregido |
| BUG-003 | Falta de capturas de pantalla de la consola del navegador limpia. | Evidencias | Media | ![Consola Limpia](../evidencias/consola/clean-console.png) | Se realizaron pruebas integrales y se capturó la consola sin errores de red o JS. | evidencias/consola/ | Corregido |

## Como definir la prioridad

- **Alta:** afecta una funcion principal del proyecto.
- **Media:** afecta usabilidad, documentacion, presentacion o experiencia.
- **Baja:** detalle visual, mejora menor o ajuste no critico.

## Reflexion breve

Escribe que bug fue mas importante y por que:

> El BUG-001 fue el más crítico porque afectaba la integridad de los datos en la base de datos simulada, permitiendo registros basura. Corregirlo asegura que la retroalimentación recolectada sea de valor técnico.
