# Auditoría: regla ↔ contenido, video por video

**La ecuación:** una regla sirve solo si tiene **contenido** (datos, archivos, herramientas) y **se cumple de verdad**.
Revisado el 24 dic 2026 contra la fuente: código de los mods, repo y `MEMORIA.md`.
Los detalles de cada negocio están en el repositorio privado, no aquí.

- ✅ **aplicada:** hay regla, contenido y prueba.
- 🟡 **a medias:** hay regla pero falta contenido o uso real.
- ❌ **falta:** no está aplicada.
- ➖ **no aplica** a nuestra operación diaria (aprendido, sin acción).

**Valor** = cuánto sirve para el trabajo diario: **Alto**, **Medio** o **Bajo**.

## Claude y cómo trabajar

| # | Video | Regla | Valor | Estado | Evidencia, o lo que falta |
|---|---|---|---|---|---|
| 0 | astrokobi | Una persona aprueba lo que sale hacia afuera | Alto | ✅ | Permisos por acción en el entorno; pido confirmación antes de publicar o enviar. |
| 3 | oogwaybusiness | Tarea repetida → script | Alto | ✅ | **Hoy:** `claudia-mods/release.sh` (antes empaquetaba a mano); script de inicio; tema congelado. |
| 4 | nicklaunches | Las reglas se hacen cumplir con hooks (exit 2); haz fallar el hook a propósito | Alto | ✅ | quick-read 0.4.0: check antes de "listo", con 11 tests y 4 mutantes atrapados; corrida real lo hizo regresar. |
| 5 | remonbiz | Argumento en contra antes de aceptar | Alto | ✅ | **Hoy:** comando `/contra`; probado en real: argumentó contra mi propio plan del repo público y le hice caso. |
| 12 | bengusberg | Uno construye, otro rompe, otro revisa | Alto | 🟡 | Hago tests y mutantes yo mismo; **falta** un revisor separado (otro agente) en cambios grandes. |
| 16 | matt_thecoder | Tablero de estado + reporte diario | Medio | 🟡 | Panel de sesión y Context graph; HQ 2.0 actualiza MEMORIA a diario. **Falta** reporte diario que te llegue a ti. |
| 18 | htdtips | 12 usos de Claude; prompt para cazar contradicciones; skill de voz | Alto | 🟡 | **Hoy:** `/revisa` (probado en un sitio real: encontró datos sin verificar y un error de moneda). **Falta** skill de voz de marca: no hay muestras de voz. |
| 20 | charlies.money | Plugins desde marketplaces | Medio | ✅ | Marketplace propio "claudia" instalado por el script de inicio. |
| 22 | joshualevi.ai | 7 repos útiles | Medio | 🟡 | Verificados en GitHub; **ninguno instalado**. markitdown serviría para pasar tus PDFs y Word a texto. |
| 24 | jaredrhod | El contexto es rey: carpeta por negocio, leída antes de escribir | Alto | 🟡 | **Hoy:** `context/` con plantilla, comando `/contexto` y un primer borrador privado. **Falta** cliente real, preguntas reales y voz de cada negocio. |
| 26 | itsmariahbrunner | Una herramienta por función del negocio | Medio | ❌ | No hay mapa de qué herramienta hace qué en tus negocios. |
| 27 | sabrina_ramonov | Modelo, skills, conectores, proyectos, instrucciones, permisos | Alto | 🟡 | Instrucciones (quick-read) y permisos sí. **Faltan** conectores autorizados (Notion, HubSpot, Klaviyo… piden login). |
| 28 | sbtimleeai | Agente que edita video con herramientas | Bajo | ➖ | Repo browser-use/video-use verificado; sin uso hoy. |
| 31 | kurogamez4 | Cualquier servicio con URL de MCP es un conector | Medio | 🟡 | Sé hacerlo; **falta** decidir qué servicios conectar. |
| 33 | thecodingsloth | Rutas de aprendizaje en orden (roadmap.sh) | Bajo | ➖ | Útil si aprendes un stack nuevo. |
| 57 | microscopicsun | Nombra el hueco exacto y aprende eso | Alto | ✅ | Es el principio 2 ("trabajar hacia atrás"), en quick-read y MEMORIA. |

## Marketing y negocio

| # | Video | Regla | Valor | Estado | Evidencia, o lo que falta |
|---|---|---|---|---|---|
| 2 | build_in_public | Medir clics desde respuestas de IA (Search Console) | Medio | ❌ | **Falta** acceso a Search Console del sitio. |
| 6 | andrew.createss | Ofrecer anuncios a negocios locales | Bajo | ➖ | Idea de negocio, no regla. |
| 9 | restructureai | El marketing es un ciclo; archivos de contexto; tú das el sí final | Alto | ❌ | **Falta** todo el ciclo: no hay métricas ni calendario de contenido. Depende de la carpeta de contexto. |
| 14 | mplentg | Probar muchas variantes rápido y cortar las malas | Medio | ❌ | Sin anuncios corriendo todavía. |
| 19 | lior | Ideas de startups | Bajo | ➖ | Inspiración. |
| 21 | cnn | Clipping: pagar por vistas | Medio | ❌ | Estrategia de distribución; **falta** decidir si se usa. |
| 30 | kallaway.marketing | Rúbrica de hooks ganadores para generar y calificar | Alto | ❌ | **Falta** la rúbrica: necesita los videos o posts que mejor te funcionaron. |
| 32 | biancadropshipss | Dropshipping con IA | Bajo | ➖ | Hype; no aplicar. |
| 43 | duodedosoficial | Estudiar videos con más vistas que suscriptores | Alto | ❌ | **Falta** elegir los temas a investigar. |
| 54 | chase_ai_ | Agentes simples que dejan borradores, no envían | Medio | 🟡 | Regla de aprobación sí; **no hay** agente de email armado. |

## Imágenes y video

| # | Video | Regla | Valor | Estado | Evidencia, o lo que falta |
|---|---|---|---|---|---|
| 15 | dawoodzahidd | Prompt JSON → avatar → producto → video | Medio | ❌ | Sin producción de video todavía. |
| 35 | ericdoesecom | Consistencia: imágenes de inicio fijas, una voz, imperfecciones | Alto | 🟡 | **Hoy:** anclas de marca sacadas del CSS de un sitio (colores, tipografía). **Faltan** logo, foto real y voz. |
| 41 | theofficialailab | Spec antes de generar | Alto | ✅ | **Hoy:** comando `/spec`; regla en quick-read. |
| 44 | yodominolaia | Semilla fija + misma descripción por escena | Medio | 🟡 | Regla en MEMORIA; sin avatar definido. |
| 51, 52 | benrekemeyer, creandoconjhonathan | Fórmula de prompt de retrato + "conserva la cara" | Medio | ❌ | **Falta** foto de referencia de calidad (chef, dueño o producto). |
| 7, 8, 10, 36, 40, 42, 55, 56 | varios | Herramientas de video, clones y modelos con IA | Medio | ➖ | Catálogo de herramientas en la base de conocimiento; usar cuando haya un proyecto de video. |
| 37 | pham.mp4 | Videos falsos y sin marca de agua | — | ➖ | **No aplicar** (táctica gris). |

## Otros

| # | Video | Valor | Estado | Nota |
|---|---|---|---|---|
| 11, 13 | ariacodez, iphopad_ | Bajo | ➖ | OSINT; ojo con privacidad. |
| 23 | yejinson124 | Bajo | ➖ | Cursos MIT gratis. |
| 29 | byjackprice | Medio | ➖ | Stickers NFC → Telegram: idea para operación diaria (tarea hecha, inventario). |
| 34, 38, 39 | noggi_now, usernameinstead, rpn | Bajo | ➖ | Sin acción. |
| 1, 25, 45–50, 53 | (no son de IA) | — | ➖ | Sin acción. |

## Resumen

- **✅ 7 aplicadas** (0, 3, 4, 5, 20, 41, 57); **3 reforzadas hoy** con herramientas nuevas (3, 5, 41).
- **🟡 10 a medias**: casi todas por **falta de contenido tuyo** (cliente, voz, fotos, métricas).
- **❌ 9 faltan**: casi todas de **marketing**, y dependen de lo anterior.
- **El cuello de botella es uno:** la **carpeta de contexto de cada negocio**. Con ella se destraban 24, 9, 30, 35, 18 y 51.
