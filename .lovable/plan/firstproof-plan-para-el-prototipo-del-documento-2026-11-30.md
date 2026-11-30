# firstProof · plan para el prototipo del documento

El nombre de la app es firstProof en todas partes (el documento dice «Probado»). Aprovecho lo que ya está hecho (datos guardados en el navegador, formatos, precios, colores) y reorganizo las pantallas para que encajen con las dos tareas de prueba.

## Tareas que deben poder hacerse sin ayuda
- A) Estudiante: registrarse → entregar un reto → ver la nota y el perfil.
- B) Empresa: evaluar entregas con la rúbrica → elegir un plan → dar de alta la empresa (gratis o con pago simulado).

## Pantallas
| Ruta | Qué incluye |
| --- | --- |
| / | Hero nuevo, tarjeta de Lucía M. con radar animado, «Cómo funciona», dos datos con su fuente, bloque para empresas |
| /registro | Pestañas Estudiante / Empresa según ?rol, validación en línea, botón desactivado hasta que todo sea válido |
| /retos | 6 retos nuevos, filtros por área y tipo, buscador, orden por fecha, plazas restantes, estado vacío |
| /retos/:id | Problema, entregable, rúbrica de 4 criterios con descripción por nivel, quién evalúa; formulario de 3 ideas + dato propio + adjunto (solo nombre), contador, borrador automático |
| /perfil | Insignia «Perfil verificado», radar de 5 competencias, nota media, historial con estados, «Entregar versión 2», «Copiar enlace público»; una entrega nueva pasa a «Evaluada» a los 8 s |
| /empresa/evaluar | Reto de Huerta Viva con 5 entregas, nota previa de la IA, rúbrica 1-5, feedback en 3 puntos, cronómetro y tiempo medio, ranking que se reordena, «Invitar a defensa» y «Contratar» |
| /precios | 3 planes (central destacado), frase sobre agencias, FAQ de 4 preguntas, bloque para universidades; botón «Contratar a [candidato]» si vienes del panel |
| /alta | Resumen del plan y candidato, CIF validado, dirección, tarjeta simulada con máscaras; el plan gratis no pide tarjeta; carga de 1,5 s y pantalla de éxito |

Cabecera: wordmark «firstProof» en Space Grotesk con punto lima, enlaces según rol y selector Estudiante / Empresa. Pie: «Reiniciar demo» y «Prototipo de clase · datos de ejemplo». Avisos (toasts) para confirmaciones, esqueletos de carga y estados vacíos en listas.

## Qué desaparece
Las pantallas actuales /perfil/:id, /empresa y /empresa/publicar se sustituyen por /perfil, /empresa/evaluar, /precios y /alta.

## Detalles técnicos
- Datos en src/data (retos, candidatos, perfil de Lucía); estado en src/lib/store.ts con localStorage y reinicio.
- Componentes en src/components (cabecera, tarjeta de reto, rúbrica, radar con Recharts, formulario de tarjeta, cronómetro).
- Reglas con test: comisión 20 %, contratación 600 €, nota por rúbrica, validación de CIF y email universitario, subida de Aprendizaje con la versión 2.
- framer-motion de 150-250 ms con movimiento reducido respetado; objetivos de 44 px; probado a 375, 768 y 1280 px.
