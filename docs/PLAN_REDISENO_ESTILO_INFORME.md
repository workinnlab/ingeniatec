# Plan detallado y registro del rediseño visual de IngeniaTEC

**Referencia visual:** [copia local del diseño del informe](DESIGN.md), originada en `informe_emprendimiento_2026-2027/DESIGN.md` y sus tokens de `src/styles/tokens.css`.

**Páginas cubiertas:** `index.html`, `banco-proyectos.html` y `rincon-ia.html`.
**Resultado:** identidad visual aplicada y comprobada localmente el 2 de diciembre de 2026.

## 1. Requisitos que gobiernan el cambio

1. Mantener todo el contenido visible: títulos, párrafos, cifras, tablas, textos de ayuda, enlaces, imágenes y logotipos.
2. Mantener el sitio como tres páginas HTML desplazables. El informe es una presentación, pero su navegación por diapositivas no corresponde a IngeniaTEC.
3. Mantener la terminal del hero: comandos, historial, foco, cursor, desplazamiento y altura fija. El fondo orbital debe situarse detrás sin bloquearla.
4. Aplicar el sistema visual completo de la referencia a la interfaz: fondos, superficies, bordes, radios, tipografía, estados, controles y ritmo visual.
5. Conservar las interacciones de Bootstrap y JavaScript. Ninguna decisión de estilo debe alterar identificadores, atributos de datos ni cálculos.

## 2. Sistema visual trasladado

| Elemento | Valor y uso |
| --- | --- |
| Lienzo | `#1D1F22` en las tres páginas |
| Superficies | `#25282C` en tarjetas; `#2E3237` en controles y cabeceras; `#373C42` al interactuar |
| Bordes | `#3E434A` como línea fina; `#5B626C` para énfasis y estados |
| Texto | `#FFFFFF` para titulares y valores; `#F2F3F5` para lectura; `#C2C7CF` para texto secundario; `#8C939E` para metadatos |
| Fuentes | Archivo para titulares, Public Sans para lectura, JetBrains Mono para etiquetas, cifras técnicas y terminal |
| Formas | Esquinas de 2 a 4 px en botones, campos, tarjetas y cuadros; círculos únicamente en controles circulares y puntos; cápsula en controles agrupados |
| Estados | Botones y pestañas activos con blanco sobre grafito invertido; hover con superficie elevada; foco blanco de 2 px |
| Movimiento | Animación orbital en la portada; estado fijo para `prefers-reduced-motion` |

Los valores viven en `css/informe-theme.css`, que también ofrece alias a las variables antiguas (`--bg-primary`, `--primary`, `--accent-cyan`, etc.) para que ninguna regla o estilo incrustado quede sin resolver durante la transición. Las fuentes se cargan en las tres páginas con alternativas del sistema si falla la descarga externa.

## 3. Trabajo realizado, paso a paso

### 3.1 Base CSS y fuentes

1. Cambiar las fuentes anteriores Orbitron, Rajdhani e Inter por las tres familias de la referencia en hojas y páginas, sin modificar las palabras del contenido.
2. Convertir los valores cromáticos de `css/styles.css`, los bloques `<style>` de Banco y Rincón IA, los estilos HTML y las salidas visuales de JavaScript a la rampa de grises.
3. Reducir radios antiguos grandes a 4 px donde son bordes de paneles o tarjetas. Mantener los círculos cuando cumplen una función de control o indicador.
4. Cargar `css/informe-theme.css` después de Bootstrap y de los estilos anteriores. Esta hoja expresa el diseño final por componente y evita cambios estructurales bruscos en el CSS histórico.
5. Mantener las utilidades de Bootstrap para cuadrículas, separación, acordeones y diálogo. El tema cambia su apariencia, sin sustituir el mecanismo que los hace funcionar.

### 3.2 Inicio (`index.html`)

1. Rediseñar la navegación fija como barra grafito translúcida con divisor fino, enlaces monoespaciados y CTA blanco.
2. Convertir el hero a fondo grafito con canvas orbital y una capa de lectura sobre el movimiento. Mantener las dos columnas de contenido y terminal.
3. Aplicar Archivo al titular, Public Sans al texto, JetBrains Mono al encabezado técnico y controles, y cifras tabulares a los indicadores.
4. Vestir la terminal con superficie pizarra, marco fino, cabecera elevada y cursor blanco. Conservar su regla de altura `clamp(380px, 54vh, 480px)`, flex internos y scroll del historial.
5. Unificar las secciones Nosotros, Equipo, Líneas, Galería, WorkInnLab, CTA, Contacto y pie con superficies, bordes y botones de la referencia. Mantener las fotos en sus colores originales.
6. Adaptar formularios, etiquetas flotantes, enlaces, tarjetas, controles de galería, lightbox y estados de foco a la misma identidad.

### 3.3 Fondo orbital (`js/orbital-hero.js`)

1. Adaptar a JavaScript del sitio estático la idea cinética del canvas de la referencia; no importar React ni datos académicos ajenos al sitio.
2. Dibujar veinte cuerpos, trayectorias elípticas, estelas, estrellas y núcleo en escala de grises. Rotular solo conceptos ya presentes: Impresión 3D, Electrónica, Robótica, Software y WorkInnLab.
3. Usar `pointer-events: none` sobre el canvas y ubicarlo por detrás de los textos y de la terminal.
4. Ajustar el tamaño con `ResizeObserver`, limitar la resolución a `devicePixelRatio` 2, detener cuadros fuera de pantalla o en pestaña oculta y dibujar una composición fija si se solicita movimiento reducido.

### 3.4 Banco de Proyectos (`banco-proyectos.html`)

1. Rediseñar cabecera, introducción, selector de vistas, cifras, mapa TRL, filtros, tarjetas, etiquetas, fichas y diálogo.
2. Dar superficies editoriales a la documentación extensa: secciones, tablas, anexos, pipeline, simulador, checklist, notas y pie.
3. Cambiar los colores incrustados en HTML y los asignados por el simulador a la rampa monocromática. Mantener los valores, cálculos y textos.
4. Diferenciar estados con contraste y contorno: punto sólido para activo y punto de borde discontinuo para condicionado. Conservar las etiquetas textuales de estado.
5. Mantener los identificadores y atributos `data-*` usados para búsqueda, filtros, pestañas, apertura y cierre del diálogo, puntuación y progreso.

### 3.5 Rincón IA (`rincon-ia.html`)

1. Rediseñar cabecera, buscador, hero, menú lateral, tarjetas de bienvenida, bloques de código, tablas, avisos, badges, acordeones y pie.
2. Ajustar la cuadrícula de escritorio a 20 % para el menú, 55 % para lectura y 25 % para Destacado. La cuadrícula previa dejaba 2 de 12 columnas vacías y comprimía demasiado la última columna.
3. Mantener los `id`, enlaces internos y atributos de Bootstrap que gobiernan búsqueda, cambio de sección y acordeones.
4. Presentar los distintivos cromáticos de Destacado en gris mediante un filtro visual, conservando sus caracteres y texto originales.

### 3.6 Micropartículas en todo el sitio (`js/site-particles.js`)

1. Añadir un canvas fijo y decorativo a cada una de las tres páginas. La capa tiene `pointer-events: none`, por lo que no intercepta enlaces, campos ni controles.
2. Dibujar micropartículas blancas y grises de baja opacidad, con desplazamiento lento, sobre el lienzo grafito. Se ajusta la cantidad al tamaño de la pantalla y se limita la resolución a `devicePixelRatio` 2.
3. Hacer transparentes los fondos de las secciones principales para que la misma capa sea visible durante todo el recorrido. Mantener opacas las tarjetas y formularios para proteger la lectura; cabeceras y pies usan grafito translúcido.
4. Conservar el canvas orbital propio del hero. Las micropartículas globales aparecen en las demás secciones y no compiten con esa escena.
5. Detener la animación cuando la pestaña se oculta y mostrar un cuadro estático cuando se prefiere movimiento reducido.

### 3.7 Áreas con proyectos en Líneas de Trabajo

1. Sustituir las cuatro tarjetas generales por las siete áreas reales de `fieldLabels` y `fieldOrder` en `src/data/portfolio2026.ts` del informe: agrotecnología, IA, software, XR, robótica, movilidad y sostenibilidad.
2. Mostrar en cada tarjeta los nombres de los proyectos asignados a esa área por `fieldKey`, con recuentos 2, 3, 1, 1, 2, 2 y 1 respectivamente. El total es de 12 proyectos ejecutados en 2026.
3. Diferenciar este catálogo basado en resultados de las seis líneas tecnológicas propuestas para 2027 en `src/data/plan2027.ts`.
4. Usar el tratamiento de los espacios de evidencia de las slides: superficie `#212428`, borde `1px dashed #5B626C`, radio de 2 px y marcas de esquina. Disponer cuatro tarjetas por fila en escritorio, dos en tableta y una en móvil, sin el antiguo bento asimétrico.
5. Actualizar inicialmente el indicador del hero a siete áreas con proyectos, conservar la terminal y actualizar el README. La revisión posterior de Nosotros precisó ese indicador como «7 líneas de trabajo» y añadió «6 proyectos activos» como cifra distinta del portafolio histórico.

### 3.8 Marcos de evidencia en las tarjetas de todo el sitio

1. Extender el borde punteado de las tarjetas de Líneas de Trabajo a las tarjetas de equipo, indicadores, galería, WorkInnLab, contacto y CTA en Inicio.
2. Aplicar el mismo marco a las fichas de proyectos generadas por JavaScript y a las tarjetas, métricas, paneles documentales, notas y checklist del Banco de Proyectos.
3. Usarlo también en las tarjetas, bloques de código, avisos y acordeones de Rincón IA.
4. Dibujar cuatro marcas de esquina con una capa CSS que no recibe eventos (`pointer-events: none`), sin insertar nodos ni modificar los componentes dinámicos. Mantener bordes propios en botones, campos, tablas y terminal para preservar su función y legibilidad.
5. Mantener el radio de 2 px y el color `#5B626C`; al pasar el puntero por una tarjeta interactiva, aclarar solo el borde.

### 3.9 Revisión de Nosotros e indicadores

1. Reorganizar `#nosotros` en un encabezado amplio, un bloque editorial de texto y un panel de identidad con el logo vertical. Conservar literalmente los dos párrafos y el título existentes.
2. Retirar las cuatro tarjetas flotantes de tecnología de esa sección y usar un panel recto con el mismo borde discontinuo y las cuatro marcas de esquina de las demás tarjetas. Las líneas de trabajo siguen presentes en su sección propia.
3. Dar a los indicadores tres tarjetas de ancho uniforme con etiquetas claras: **12 miembros**, **6 proyectos activos** y **7 líneas de trabajo**. Actualizar también las cifras del hero para que no contradigan a Nosotros.
4. Mantener separado el portafolio histórico de **12 proyectos ejecutados en 2026** que aparece en Líneas y Proyectos. La cifra de seis se refiere exclusivamente a proyectos activos y no sustituye el total histórico.
5. Animar las cifras con `requestAnimationFrame` al entrar las tarjetas en pantalla: iniciar visualmente en cero, subir durante 1,5 segundos y terminar exactamente en 12, 6 y 7. Ejecutar una sola vez por visita; con movimiento reducido o sin `IntersectionObserver`, mostrar directamente la cifra final.
6. Conservar en HTML los valores finales para que sigan siendo legibles sin JavaScript. Adaptar la cuadrícula a una sola columna en móvil y evitar desbordamiento horizontal.

### 3.10 Galería fotográfica en profundidad

1. Conservar el stack estático de HTML, CSS y JavaScript para publicar directamente en GitHub Pages. El proyecto principal no tiene React, TypeScript, Tailwind, shadcn ni `/components/ui`; por ello, adaptar la escena propuesta en lugar de insertar el TSX o añadir un build que afecte las otras páginas.
2. Sustituir el anillo 3D de escritorio por un canvas WebGL2 dentro de `#galleryStage`. Dibujar las nueve fotos locales como planos segmentados con curva y onda al interactuar, distintos niveles de profundidad, desenfoque, atenuación y transición de escala/color. Distribuirlas entre izquierda, centro y derecha para evitar que se amontonen.
3. Mantener filtros, datos, títulos, descripciones, control de pausa, contador y visor ampliado. La ficha de la foto activa se coloca debajo de la escena para no tapar la imagen. La rueda sobre la escena avanza por las fotos; fuera de ella, desplaza normalmente la página. Añadir arrastre, flechas con foco y clic o Enter para ampliar.
4. Reducir la altura del escenario a un máximo de 450 px y eliminar su borde y marcas de esquina. Mantener los controles en un grupo compacto sin una barra de ancho completo. No alterar los marcos de las demás tarjetas.
5. Usar la cuadrícula existente por debajo de 992 px, cuando WebGL2 falle y al abrir el HTML directamente con `file://` si el navegador impide usar esas imágenes como texturas. Detener el bucle fuera de pantalla o en pestaña oculta. Con movimiento reducido, desactivar el avance automático.
6. Cargar fotografías desde `assets/galeria/`, sin imágenes remotas ni dependencias npm. Mantener los valores `id` del visor para conservar sus controles, retorno del foco y teclas Escape y flechas.
7. Incluir los iconos de filtros, flechas, pausa, reproducción, ampliar y cerrar como símbolos SVG internos del HTML. Así estos botones no dependen de que cargue la fuente externa Bootstrap Icons; conservar sus etiquetas accesibles y el color heredado del botón.

## 4. Conflictos detectados y solución

| Conflicto | Riesgo de rotura | Solución aplicada |
| --- | --- | --- |
| Bootstrap, `css/styles.css` y bloques `<style>` de cada página definen el mismo componente | Un color o fondo anterior puede reaparecer según el orden o especificidad | Cargar el tema al final; usar selectores de página y componente para las propiedades finales; conservar las clases de Bootstrap que tienen función |
| Reglas históricas con `!important` | La nueva apariencia podría no verse aunque se cargue al final | Prioridad específica en el tema solo donde existe competencia real; validar el resultado en Chrome |
| Colores y radios en atributos `style` | Un estilo incrustado gana a CSS normal | Convertir los valores anteriores a grises y radios pequeños; usar reglas específicas `!important` para los paneles que lo requieren; conservar anchos y estilos dinámicos funcionales |
| Salidas de terminal y simulador generadas desde JavaScript | Un comando o cálculo podría reintroducir colores antiguos | Cambiar solo sus cadenas de color; mantener comandos, algoritmos y datos |
| Canvas orbital sobre la terminal | Podría interceptar clics, ocultar el texto o aumentar el tamaño del hero | Canvas sin eventos de puntero, capas ordenadas y scrim de lectura; tamaño del panel de terminal preservado |
| Sistema tipo slide deck frente a sitio de desplazamiento | Copiar la estructura del informe podría romper anclas y navegación | Trasladar tokens, formas y lenguaje visual; conservar HTML, secciones, anclas y navegación actual |
| Blanco activo sobre controles oscuros | El texto podría quedar blanco sobre blanco | Invertir explícitamente color de texto en botones, pestañas y filtros activos |
| Fotos y logotipos con colores | Pasarlos a gris alteraría el contenido visual original | Conservar los archivos originales; aplicar monocromía a la interfaz que los rodea |
| Micropartículas detrás de secciones que tenían fondo opaco | El canvas podría quedar invisible o cubrir controles | Usar una capa fija detrás del contenido; secciones transparentes, paneles opacos y `pointer-events: none` |
| Seis proyectos activos frente a doce proyectos ejecutados en 2026 | Las cifras podrían parecer incompatibles | Etiquetar explícitamente el indicador como «proyectos activos» y mantener el catálogo histórico de 12 con su contexto temporal |

## 5. Comprobaciones y criterios de aceptación

### Comprobaciones realizadas

- `node --check` pasó en `js/main.js`, `js/terminal.js`, `js/orbital-hero.js` y `js/gallery.js`.
- `git diff --check` pasó sin errores de espacios.
- Comparación de texto visible de los tres HTML con `HEAD`: coincidencia completa en Inicio, Banco y Rincón IA.
- Capturas inspeccionadas en Chrome de las tres páginas a 1440 × 900 y de las tres a 390 × 844. La columna Destacado se volvió a inspeccionar tras ampliar su ancho.
- Prueba con Chrome DevTools: `clear` dejó solo la línea de entrada y conservó exactamente la altura de la terminal; `help` añadió su salida; el canvas tuvo tamaño real; no hubo excepción de JavaScript.
- Banco: se mostraron nueve tarjetas, una búsqueda sin coincidencias activó el vacío, y el diálogo y las pestañas abrieron y cerraron correctamente.
- Rincón IA: búsqueda, enlace a sección y acordeón respondieron correctamente.
- Las tres páginas cargaron el tema y tuvieron `scrollWidth = 390` con viewport móvil de 390 px; no se detectó desbordamiento horizontal.
- El canvas de micropartículas tuvo dimensiones reales y posición fija en las tres páginas; `pointer-events` calculado fue `none`. Se repitieron las pruebas de terminal, filtros, diálogo, búsqueda y acordeones sin excepciones de JavaScript tras añadirlo.
- Las siete tarjetas de Líneas de Trabajo se inspeccionaron en escritorio y móvil. La sección no produjo desbordamiento horizontal y la repetición de las pruebas funcionales no registró excepciones.
- Se verificó en Chrome que tarjetas de Inicio, Banco y Rincón IA calculan `border-top-style: dashed`; las capturas de equipo, fichas de proyectos y Rincón IA muestran las marcas de esquina. Terminal, filtros, pestañas, diálogo, búsqueda y acordeones siguieron funcionando; a 390 px no hubo desbordamiento horizontal.
- La nueva sección Nosotros se inspeccionó en Chrome, escritorio y móvil. Los contadores comenzaron en 0, pasaron por 6/3/3 a los 350 ms y terminaron en 12/6/7; con movimiento reducido mostraron 12/6/7 directamente. Las tarjetas conservaron el marco discontinuo. Se repitieron terminal, filtros, diálogo, búsqueda y acordeones, sin excepciones de JavaScript ni desbordamiento a 390 px.
- La galería en profundidad se comprobó en Chrome desde un servidor HTTP local: WebGL2 cargó las nueve imágenes, la rueda y la flecha de teclado cambiaron el contador, pausa y reanudación respondieron, el filtro Eventos dejó seis fotografías y el visor abrió, avanzó y cerró. La escena calculó 1296 × 450 px en escritorio, sin borde visible; en móvil se conservaron las nueve tarjetas de la cuadrícula y a 390 px no hubo desbordamiento. Al abrir `file://`, apareció la cuadrícula de respaldo sin excepción. La terminal, Banco y Rincón IA siguieron funcionando sin excepciones.
- Los iconos SVG de filtros, anterior, siguiente, pausa, enlace al visor y controles del visor se midieron renderizados en Chrome; todos tuvieron dimensiones positivas y color visible. La prueba funcional de la galería y las otras páginas siguió pasando sin excepciones.

### Criterio para cambios futuros

Si se añade una tarjeta, control o sección, debe usar los tokens de `css/informe-theme.css`. Evitar nuevos colores saturados, gradientes cromáticos y radios grandes. Antes de publicar otro cambio visual, repetir capturas de escritorio y móvil y las interacciones de terminal, filtros, diálogo, búsqueda y acordeones. La entrega real del formulario externo no se ejecutó durante esta verificación para evitar enviar datos de prueba.
