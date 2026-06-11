# 04 - Plan de mejora final

El plan de mejora final explica como podria evolucionar el proyecto despues de la entrega. No debe ser una lista superficial; cada mejora debe estar justificada.

| Mejora propuesta | Problema o necesidad que atiende | Prioridad | Como se implementaria? | Beneficio esperado |
|---|---|---|---|---|
| Exportación a PDF de reportes QA | Dificultad para compartir el estado del proyecto con stakeholders externos. | Media | Usando la librería jsPDF para capturar el contenido del dashboard. | Facilitar la entrega de informes de calidad. |
| Sistema de Login | Actualmente cualquier usuario puede editar o borrar bugs. | Alta | Implementando un middleware de autenticación con JWT o Firebase. | Seguridad y trazabilidad de quién reporta los errores. |
| Filtros avanzados en la tabla | La tabla se vuelve difícil de leer cuando hay más de 50 registros. | Baja | Usando DataTables.js para agregar búsqueda y paginación. | Mejorar la experiencia de usuario (UX). |

## Mejora mas importante

Explica cual mejora seria la primera que implementarias y por que:

> 
> La implementación del **Sistema de Login** es primordial. En un entorno de producción real, la trazabilidad es clave; necesitamos saber quién detectó el bug y quién lo corrigió para mantener un flujo de trabajo responsable.
