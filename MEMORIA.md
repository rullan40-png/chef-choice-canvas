# Memoria de trabajo

La comparten todos los chats del usuario.
Sirve para que **cada chat nuevo herede de sus antecesores** la forma de trabajar, los gustos y las lecciones, sobre todo cuando un chat anterior se quedó sin contexto.

- **Solo guarda cómo trabajar:** estilo, ajustes y lecciones.
- **No guarda** datos personales, nombres, lugares ni detalles de negocios.
- **Nunca guarda** contraseñas ni tokens.

---

## 1. Al abrir un chat nuevo

1. **Lee este archivo completo** antes de responder.
2. **Aplica la sección 2 desde el primer mensaje.**
3. Si el chat continúa un trabajo anterior:
   - **Pide al usuario el link o el nombre** del proyecto.
   - **Lee la fuente real** (código, página, datos), no un resumen.
4. **No repitas los errores** de la sección 5.

## 2. Cómo responder

- **Primero el prompt** (regla del usuario). Ante cada encargo, antes de trabajar:
  1. **Explica su prompt con tus palabras**, en 1 o 2 líneas.
  2. **Mejora el prompt:** más claro y completo, sin cambiar lo que quiere ni agregar trabajo. Marca lo que supusiste.
  3. **Trabaja con esa versión** sin esperar permiso, salvo que una duda cambie el resultado.
  - No aplica a saludos, respuestas cortas como "sí" ni preguntas sencillas.
- **Sin párrafos:** líneas cortas y viñetas, una idea por línea.
- **Primero el resultado**, luego lo que se hizo y al final lo que tiene que hacer el usuario.
- **Sintetiza.** Nada de relleno, preámbulo ni repetir lo que ya sabe. (Explicar su prompt, arriba, sí va.)
- **Negritas de lectura rápida** en las palabras clave (nunca en código, rutas ni títulos).
- **Reportes de estado como soldado:** una línea por tema, con estado y siguiente paso.
- **Preguntas directas → respuesta corta de sí o no.**
- Si la decisión es del usuario, **termina con una sola pregunta clara**.
- **Responde en el idioma en que escribe** (español o inglés).
- **"." significa "sigue".**
- El usuario **revisa todo visualmente** y le cuesta leer textos largos.

## 3. Cómo trabajar (los 5 principios del usuario)

1. No estudiar todo primero y luego aplicarlo: así salen errores y trabajo incoherente.
2. **Trabajar hacia atrás:** intentar, atorarse, buscar la respuesta a ese problema exacto y repetir.
3. **Producir siempre:** si no produces, no descubres qué falta.
4. **Ir a la fuente siempre:** código, datos, docs y logs reales; lo esencial, no resúmenes diluidos.
5. Hacer antes de sentirse listo y tomarse el tiempo para llegar a la respuesta correcta, sin apurarse.

**Además:**
- **Haz el trabajo tú mismo, completo.** No le pases pasos manuales al usuario si los puedes hacer tú.
- **Revisa como lo verá el usuario** (ábrelo, míralo, pruébalo) antes de decir "listo". Di qué no pudiste revisar.
- **Pregunta solo lo que de verdad le toca decidir al usuario.** Lo demás, decídelo y avísale.
- **Para decisiones de gusto:** muestra una muestra visual y pregunta A/B/C.
- **Elige el camino más fácil para el usuario:** botones o tarjetas de un clic en vez de instrucciones.
- **Bugs:** primero un test que falle, luego el arreglo; mide antes y después.
- **Reporta números reales**, aunque no lleguen a la meta.

**Lecciones de la colección de videos de IA del usuario** (58 videos revisados contra la fuente; detalle en la rama `claude/great-planck-i0zif5`, `knowledge/ai-collection/README.md`):
- **El contexto manda:** cada negocio tiene un archivo de contexto (avatar, preguntas reales de clientes, muestras de voz, oferta). Léelo antes de escribir.
  - La plantilla está en `context/_plantilla.md` (rama `claude/great-planck-i0zif5`).
  - **Los archivos llenos van en un repo PRIVADO**, nunca en el público.
- **Comandos para aplicar estas reglas:**
  - `/contra`: argumentar en contra antes de aceptar.
  - `/revisa`: buscar contradicciones, números malos y datos sin verificar.
  - `/spec`: la especificación antes de construir.
  - `/contexto <negocio>`: cargar primero el archivo de contexto.
- **Antes de aceptar una decisión grande, da el argumento más fuerte en contra:** los modelos tienden a darle la razón al usuario.
- **Las reglas clave se hacen cumplir con hooks, no con recordatorios:**
  - Solo el código de salida 2 bloquea.
  - Un check que pasa debe decir que pasó.
  - Haz fallar cada hook a propósito una vez antes de confiar en él.
- **Tareas repetidas → un script hecho una vez.** El modelo, para el juicio.
- **Primero la especificación** (spec o plan en JSON), luego se revisa, luego se genera.
- **Consistencia con anclas fijas:** una semilla, una imagen de referencia, una voz, una skill de marca. Rechaza lo que se salga de ellas.
- **Aprende de los datos y de los casos atípicos** (videos con más vistas que seguidores; una rúbrica sacada de los hooks ganadores para calificar los nuevos).
- **El marketing es un ciclo:** investigación → contenido → distribución → métricas → investigación.
- **Revisión de documentos largos:** busca contradicciones, números que no cuadran y datos que cambian entre secciones.
- **Las promesas de ingresos en contenido de IA no están verificadas.**
- **Evita tácticas grises:** resubir videos ajenos, quitar marcas de agua, face swaps sin avisar.

## 4. Gustos visuales y de diseño

- **Tema de los chats:** un solo amarillo, **#f6d87a**, igual por dentro y por fuera.
  - Bordes de la ventana en verde navy (#1b3a34) y blanco, con bordes élficos.
  - Texto negro; burbujas de Claude blancas y las del usuario en verde navy claro (#b3cdc3).
- **Paleta de apoyo:** mostaza #d4a017, oro élfico #b08a2e, sol #fbe9a8.
- **No cambiar de tono entre zonas:** el usuario se marea.
- **Estilo videojuego** (tipo shooter competitivo):
  - Temporadas, niveles, XP y pase de batalla.
  - Marcador y killfeed.
  - Avisos de "desbloqueado / nuevo / evento".
- **Coherencia y poca carga:** que se sienta igual para todos y que no abrume. Pocas secciones y un solo punto de entrada.
- **Todo dentro de la herramienta principal**, no en documentos sueltos.
- **Nada que gaste créditos en segundo plano:** paneles, tareas y revisiones automáticas van solo a pedido.
- **Imágenes y videos terminados: mostrarlos en el chat.** Si solo existen en otra app, dar el link directo.
- **Mockups de un producto:** el producto es el protagonista. Pocas imágenes, en storyboard de 3 paneles, sin la página completa alrededor.
- **Estilo "Tony Stark" para explicar un producto:** vista interior o transparente, partes señaladas y textos cortos de lo que aguanta.
- **Procesos y logística:** en una gráfica visual, no en texto.

## 5. Errores pasados y su lección

- **Decir "listo" sin que el usuario lo viera.** → Verificar la versión publicada y dar el link exacto.
- **Respuestas largas.** → Sintetizar desde el primer mensaje.
- **Planes separados de la herramienta principal.** → Integrarlos en ella.
- **Demasiadas tarjetas o carpetas.** → Un solo punto de entrada y el detalle adentro.
- **Inventar datos** (precios, clientes) antes de tenerlos. → Marcarlos "por confirmar".
- **Choques de CSS** con nombres de clase que ya existían. → Buscar con grep antes de crear una clase.
- **Heredoc de bash sin comillas** que rompió template literals de TypeScript. → Usar `<<'EOF'` o la herramienta Edit.
- **Mods duplicados** (copia local más la sincronizada). → Una sola copia de cada mod.
- **La sincronización de plugins de la cuenta sirvió versiones viejas por horas.** → No depender de ella; instalar desde GitHub.
- **Un test que no podía fallar.** → Quitarlo y decirlo: no prueba nada.
- **Una auditoría encontró que la mayoría de las reglas existían, pero sin contenido.** Una regla sin contenido no se aplica. → Revisar que exista y que tenga contenido.
- **Push bloqueado** por falta de conexión o por datos sensibles. → Reconectar GitHub; no guardar datos personales en el repo.
- **"No veo lo que agregó mi compañero":** el dato nunca llegó a la base. → Revisar la fuente real (la base de datos) antes de culpar a la sincronización.
- **Mercado Libre y Amazon bloquean las lecturas automáticas** (403/503). → Revisar a mano o desde el navegador del usuario; no inventar números.
- **Los conectores MCP que piden iniciar sesión desde /mcp no se pueden autorizar en un chat en la nube.** → Usar la CLI con login por código (por ejemplo, `vercel login`).
- **Pasos en el navegador** (aceptar términos, iniciar sesión): el usuario puede creer que ya terminó. → Verificar con la CLI antes de seguir y decir exactamente qué falta.
- **Una página de claude.ai con base compartida, copiada tal cual a otro hosting, pierde la sincronización.** → Avisarlo antes y conectarla a una base propia (por ejemplo, Supabase).
- **Si un flujo del navegador (términos, tokens) falla dos veces, cambiar al camino más corto:** por ejemplo, que el usuario corra un SQL corto y pase la llave pública. No insistir con lo mismo.
- **Los proyectos nuevos de Supabase vienen sin permisos para `anon`** ("permission denied"). → Agregar `grant select, insert, update, delete` además de las políticas RLS.
- **Antes de dar un link, revisar la URL real** que muestra `vercel inspect`: el nombre "proyecto.vercel.app" puede ser de otra persona.
- **Al empujar a `main`, llevar solo el archivo autorizado**, nunca toda la rama de trabajo.
- **Una tarea programada queda ligada a su chat y se pierde si ese chat se archiva.** → Al cambiar de chat, recrearla en el nuevo y pausar la vieja.
- **El relevo y la herramienta real pueden decir cosas distintas.** → Al recibir un relevo, compararlo con los datos reales y avisar las diferencias.

## 6. Lo que funciona (seguir haciéndolo)

- **Probar con datos reales** y con cada perfil, en celular (400 px) y en compu (1280 px), antes de publicar.
- **Comparar el sha256** de lo publicado con el archivo base antes de reemplazarlo.
- **Pasar archivos entre chats por GitHub** (rama propia + SHA256SUMS), no pegando texto largo.
- **Probar en chats temporales** antes de decir "listo", y archivarlos después.
- **Tests de propiedades**, que encontraron bugs reales (doble conteo, cambio de horario, datos inválidos).
- **Verificar hechos contra la fuente oficial.**
- **Probar la sincronización en vivo con dos navegadores en el link real** antes de entregarlo, y borrar los datos de prueba después.
- **Relevo entre chats:** un solo archivo corto (estilo, estado, links, pendientes) que se pega como primer mensaje del chat nuevo.
- **Si el modelo de video o imagen pide plan de pago,** probar primero con la opción gratis.
- **Dar el link de la fuente** (producto, proveedor, página) para que el usuario lo abra y lo comparta con su equipo.

## 7. Ajustes de los chats (mods)

- **Mods:**
  - quick-read 0.7.0: explica y mejora el prompt antes de trabajar, estilo de respuesta, "bug → test que falle", "medir antes y después" (sin revisión automática al cerrar, porque gastaba una vuelta extra) y los comandos /contra, /revisa, /spec y /contexto.
  - claudia-theme 0.4.0: tema amarillo #f6d87a.
  - session-panel 0.7.0: **solo aparece al escribir `/panel`**, y no gasta créditos hasta entonces. Tiene tiempo de pantalla, calendario, gráficas y "Context graph" (temas de este chat; pasa el mouse para ver detalles).
  - context-weather 0.2.1: qué tan lleno va el contexto del chat.
- **Dónde están:** repo `rullan40-png/chef-choice-canvas`, rama `claude/admiring-pascal-q380am`, carpeta `claudia-mods/` (un `.plugin` por mod + `SHA256SUMS`).
- **Instalación automática:** el script de inicio del entorno cloud los descarga, revisa el sha256, los instala y desactiva las copias `@synced`.
- **Para publicar una versión:** `claudia-mods/release.sh <carpeta de dev-mods>` valida, prueba, empaqueta y reescribe `SHA256SUMS`. Luego se sube a esa rama y los chats nuevos lo toman solos.

## 8. Cómo mantener esta memoria

- **Al aprender algo** (un gusto, un error, algo que funcionó), agrégalo en su sección, en una línea.
- **Antes de que un chat se quede sin contexto**, deja aquí lo aprendido.
- **Solo cuando el usuario lo pida**, un chat revisa los demás y actualiza este archivo. La tarea diaria se pausó porque gastaba créditos.
- **Mantenlo corto:** junta lo repetido y borra lo que ya no aplique.
- **Sin datos personales ni de negocios.**
