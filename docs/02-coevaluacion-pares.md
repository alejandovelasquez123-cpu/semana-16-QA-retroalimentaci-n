# 02 - Coevaluacion entre pares

Usa este formato para registrar la revision hecha por otro companero o equipo. La retroalimentacion debe ser respetuosa, tecnica y util.

## Datos generales

- Proyecto revisado:
- Revisor o equipo revisor: 
- Fecha: 11/06/2026

## Preguntas de coevaluacion

| Pregunta | Respuesta |
|---|---|
| Que funciona bien en el proyecto? | La estructura modular del JavaScript y el uso de JSON Server para persistencia. |
| Que error o debilidad encontraste? | La interfaz del dashboard era poco clara en dispositivos móviles. |
| Que evidencia revisaste? | Archivos src/js/dashboard.js y la vista responsive en Chrome DevTools. |
| Que recomendacion tecnica haces? | Aplicar clases de Bootstrap (col-md-6) para apilar los gráficos en pantallas pequeñas. |
| El proyecto esta listo para exposicion? Por que? | Sí, después de los ajustes de validación, el flujo de usuario es sólido. |

## Retroalimentacion recibida

Escribe aqui el comentario recibido o realizado:

> "Se sugiere mejorar la gestión de errores en las peticiones fetch para que el usuario sepa si el servidor está caído."

## Accion tomada despues de la retroalimentacion

> Se agregó un bloque .catch() en api.js para mostrar una alerta de SweetAlert2 cuando no hay conexión con JSON Server (puerto 3001).
