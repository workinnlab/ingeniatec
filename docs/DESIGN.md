---
name: Innovación y Emprendimiento — Facultad de Ingeniería
description: Sistema visual monocromático en grafito medio-oscuro y blanco puro para la presentación interactiva tipo slides de Innovación y Emprendimiento de la Facultad de Ingeniería (Informe 2026-2 y Plan Estratégico 2027).
colors:
  canvas-graphite: "#1D1F22"
  surface-slate: "#25282C"
  surface-elevated: "#2E3237"
  surface-hover: "#373C42"
  border-hairline: "#3E434A"
  border-strong: "#5B626C"
  ink-pure: "#FFFFFF"
  ink-primary: "#F2F3F5"
  ink-secondary: "#C2C7CF"
  ink-muted: "#8C939E"
  chart-series-primary: "#FFFFFF"
  chart-series-secondary: "#9BA2AD"
  chart-series-tertiary: "#5D636D"
  slot-bg: "#212428"
typography:
  display:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "clamp(2.25rem, 4.4vw, 4.25rem)"
    fontWeight: 700
    lineHeight: 1.04
    letterSpacing: "-0.03em"
  display-mono:
    fontFamily: "JetBrains Mono, ui-monospace, monospace"
    fontSize: "clamp(2.4rem, 4.2vw, 4.4rem)"
    fontWeight: 700
    lineHeight: 0.94
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "clamp(1.375rem, 2.2vw, 2rem)"
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Public Sans, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: "-0.01em"
  body:
    fontFamily: "Public Sans, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.55
    letterSpacing: "0em"
  label:
    fontFamily: "JetBrains Mono, ui-monospace, monospace"
    fontSize: "0.75rem"
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: "0.08em"
rounded:
  none: "0px"
  xs: "2px"
  sm: "4px"
  pill: "9999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "36px"
  slide-pad: "48px"
components:
  cta-primary:
    backgroundColor: "{colors.ink-pure}"
    textColor: "{colors.canvas-graphite}"
    typography: "{typography.label}"
    rounded: "{rounded.xs}"
    padding: "14px 24px"
  cta-secondary:
    backgroundColor: "{colors.surface-slate}"
    textColor: "{colors.ink-secondary}"
    typography: "{typography.label}"
    rounded: "{rounded.xs}"
    padding: "14px 20px"
  slide-nav-pill:
    backgroundColor: "{colors.surface-elevated}"
    textColor: "{colors.ink-primary}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "6px 12px"
  mode-switcher-active:
    backgroundColor: "{colors.ink-pure}"
    textColor: "{colors.canvas-graphite}"
    typography: "{typography.label}"
    rounded: "{rounded.xs}"
    padding: "4px 12px"
  filter-chip:
    backgroundColor: "{colors.surface-slate}"
    textColor: "{colors.ink-secondary}"
    typography: "{typography.label}"
    rounded: "{rounded.xs}"
    padding: "6px 12px"
  filter-chip-active:
    backgroundColor: "{colors.ink-pure}"
    textColor: "{colors.canvas-graphite}"
    typography: "{typography.label}"
    rounded: "{rounded.xs}"
    padding: "6px 12px"
  kpi-card:
    backgroundColor: "{colors.surface-slate}"
    textColor: "{colors.ink-primary}"
    rounded: "{rounded.xs}"
    padding: "20px"
  photo-slot:
    backgroundColor: "{colors.slot-bg}"
    textColor: "{colors.ink-muted}"
    rounded: "{rounded.xs}"
    padding: "16px"
---

# Design System: Innovación y Emprendimiento — Facultad de Ingeniería

## Overview

**Creative North Star: "La Monografía Arquitectónica y su Sistema Orbital"**

Este sistema diseña una experiencia web tipo *slide deck* (`100dvh`) pensada para presentar evidencia tecnológica, indicadores cuantitativos y estrategia institucional con el rigor de una lámina editorial suiza impresa sobre cartulina grafito. En la portada, la aplicación abre con una **simulación orbital interactiva en tiempo real sobre `<canvas>`**: veinte cuerpos —los ocho programas de la Facultad y los doce proyectos del portafolio 2026— recorren una hélice de trayectorias elípticas inclinadas, cada uno con su propia estela monocromática, mientras una cámara 3D responde al puntero. El conjunto se lee como un sistema vivo: la Facultad en el centro y, a su alrededor, la evidencia construida durante 2026.

En las láminas interiores, el lienzo pasa a una calma matemática total: en lugar de recurrir a fondos negros absolutos o acentos neón, la interfaz se apoya en un **grafito medio-oscuro equilibrado** y una **tipografía blanca de alto contraste**, permitiendo que las barras, diagramas Gantt, embudos, líneas de tiempo y fotografías de campo respiren con claridad.

**Key Characteristics:**
- **Monocromía en grafito real:** superficie base gris-carbón sin negro puro (`#000000`), evitando fatiga visual y resaltando tanto el texto blanco como las tramas de datos.
- **Portada cinética viva (`OrbitalHeroSection`):** animación orbital 3D en `<canvas>` con 20 cuerpos, estelas progresivas, campo estelar con paralaje y etiquetas que se mantienen verticales mientras la escena rota con el puntero.
- **Data-first en láminas analíticas:** cada slide interior combina síntesis ejecutiva con visualización cuantitativa o relacional (barras agrupadas, Gantt, embudos, matrices de cruce, indicadores `tabular-nums`).
- **Espacios fotográficos arquitectónicos:** contenedores de evidencia reservados con metadatos de archivo y retícula técnica mientras el usuario incorpora las fotografías reales.
- **Navegación de presentación nativa:** barra superior fija con selector de modos (`Lector` / `Mosaico [G]` / `Fichas`), cápsula flotante `← | →` en esquina inferior derecha y barra de progreso milimétrica.

## Colors

Paleta estrictamente acromática y calibrada en una rampa de grises fríos-neutros tipo grafito mineral, diseñada para proyectar elegancia minimalista y máxima legibilidad de texto blanco.

### Primary
- **Pure Architectural White** (`#FFFFFF`): Reservado para titulares de alto impacto (`Display`), cifras KPI principales, núcleo luminoso de la animación orbital, barras de serie primaria en gráficos y estados activos de botones o modos seleccionados.
- **Crisp Off-White** (`#F2F3F5`): Blanco suavizado para texto corrido principal y etiquetas de lectura prolongada; reduce el halo visual sobre proyector.

### Neutral
- **Canvas Graphite** (`#1D1F22`): Color de fondo maestro de cada slide y base del `<canvas>` orbital. Es un gris grafito profundo —nunca negro puro— que entrega una atmósfera editorial minimalista y sólida.
- **Surface Slate** (`#25282C`): Primer escalón tonal para tarjetas de indicadores, barra de selector de modo, contenedores de gráficos y paneles de síntesis de proyecto.
- **Surface Elevated** (`#2E3237`): Segundo escalón tonal para la cápsula flotante de navegación, encabezados de tabla, tooltips de gráficos y controles interactivos en reposo.
- **Surface Hover** (`#373C42`): Estado de interacción (`hover`) en filas de evidencia, tarjetas seleccionables y controles de navegación.
- **Slot Background** (`#212428`): Fondo específico de los espacios reservados para fotografías de evidencia antes de recibir imagen.
- **Border Hairline** (`#3E434A`): Líneas divisorias estructurales (`1px`), ejes de gráficos, cuadrículas base y marcos de evidencia.
- **Border Strong** (`#5B626C`): Contorno de énfasis para marcos de evidencia activos, focos de teclado y bordes de tarjetas destacadas.
- **Ash Secondary** (`#C2C7CF`): Subtítulos, descripciones de proyectos, etiquetas de los proyectos en la animación orbital y leyendas de gráficos.
- **Graphite Muted** (`#8C939E`): Códigos de indicador (`I-01`, `E-15`), numeración de slide (`01 / 15`), metadatos de fecha/lugar y etiquetas técnicas de ejes.

### Data Visualization & Canvas Translucent Tokens
- **Series Primary** (`#FFFFFF`): Valor actual (`2026-2`) o *Meta Base 2027* en barras, núcleo central y nodos principales.
- **Series Secondary** (`#9BA2AD` con trama SVG diagonal opcional): *Meta Ampliada 2027* o capacidad proyectada.
- **Series Tertiary** (`#5D636D` con trazo punteado/discontinuo): Líneas base, órbitas de referencia y estados pendientes.
- **Chrome Translucent Backdrop:** `rgba(29, 31, 34, 0.90)` para la barra superior fija y `rgba(46, 50, 55, 0.90)` para la cápsula flotante de navegación; permite percibir el movimiento de la portada sin perder contraste de lectura.
- **Orbital Trail Ramp:** cada estela nace transparente en la cola y llega a `rgba(255, 255, 255, 0.78)` en la cabeza del cuerpo, modulada por su propio tono de gris (`#FFFFFF` → `#A8B0BA`) y por un factor de brillo (`1.1` programas, `0.85` proyectos). El grosor crece de `0.6px` a `1.7px` a lo largo de la estela.

### Named Rules
**The No-Pure-Black Rule.** Ninguna superficie del sitio puede usar `#000000` (ni fondos secundarios casi negros como `#0c0e11`). El fondo maestro y las transiciones del `<canvas>` parten de Canvas Graphite (`#1D1F22`) para preservar el carácter gris-grafito minimalista solicitado.
**The Zero-Chroma Rule.** No se introducen colores saturados (azul, verde, naranja, rojo) en botones, insignias, partículas o gráficos; toda diferenciación visual se resuelve mediante luminancia en escala de grises, desenfoque translúcido sutil en la barra superior y la cápsula flotante, y patrones SVG (sólido, achurado diagonal a 45°, contorno punteado).

## Typography

**Display Font:** `Archivo` (fallback: `system-ui, sans-serif`)

**Display Mono Variant (Portada):** `JetBrains Mono` Bold uppercase (opcional para el titular monolítico de Slide 01)

**Body Font:** `Public Sans` (fallback: `system-ui, sans-serif`)
**Label/Mono Font:** `JetBrains Mono` (fallback: `ui-monospace, monospace`)

**Character:** Combinación técnica-editorial de alta precisión. `Archivo` aporta presencia arquitectónica firme en los titulares de las láminas analíticas; `JetBrains Mono` en peso `700` y tracking cerrado (`-0.04em`) otorga al titular de portada un carácter de instrumento aeroespacial y consola de ingeniería, además de ordenar cifras, porcentajes, códigos de evidencia y telemetría con ancho fijo; `Public Sans` garantiza lectura nítida en fichas y descripciones.

### Hierarchy
- **Display** (weight `700`, `clamp(2.25rem, 4.4vw, 4.25rem)`, line-height `1.04`, tracking `-0.03em`): Títulos principales de tesis en cada slide interior. Máximo 8–10 palabras.
- **Display Mono Hero** (weight `700`, `clamp(2.4rem, 4.2vw, 4.4rem)`, line-height `0.94`, tracking `-0.04em`, uppercase): Titular monumental exclusivo de la portada (Slide 01) sobre el lienzo orbital.
- **Headline** (weight `600`, `clamp(1.375rem, 2.2vw, 2rem)`, line-height `1.15`, tracking `-0.02em`): Encabezados de sección o cifras KPI destacadas dentro de tarjetas (`9`, `19`, `16`).
- **Title** (weight `600`, `1.0625rem` / `17px`, line-height `1.3`): Marca de cabecera (`FACULTAD DE INGENIERÍA`), nombres de proyectos (`AVANTE`, `Backtrack`, `TechCamp`) y títulos de gráficos.
- **Body** (weight `400`, `0.9375rem` / `15px`, line-height `1.55`): Texto descriptivo conciso en bullets, fichas y resúmenes. Longitud máxima recomendada `58–65ch`.
- **Label / Data Mono** (weight `500`, `0.75rem` / `12px`, line-height `1.2`, tracking `0.08em`, uppercase para kickers): Numeración de lámina (`01 / 15`), códigos (`E-14`, `I-11`) y etiquetas de eje.

### Named Rules
**The Tabular Numerals Rule.** Todo número en gráficos, matrices KPI, telemetría de portada, cronogramas y contadores debe llevar `font-variant-numeric: tabular-nums` para evitar saltos visuales durante animaciones en tiempo real o filtros.
**The Slide Scannability Rule.** Ningún slide puede contener párrafos corridos largos; la información documental se sintetiza en cifras destacadas, micro-fichas estructuradas y comparativos visuales.

## Layout

Cada lámina funciona en escritorio (`>= 1024px`) como un lienzo fijo de **`100dvh` (`100vw`) sin desbordamiento vertical interno**, organizado sobre una **retícula modular de 12 columnas** (`max-width: 1680px`, centrado) con margen horizontal amplio (`48px` en escritorio, `24px` en móvil) y separación uniforme entre módulos (`24px`–`32px`).

- **Barra superior fija (`64px` / `4rem`):**
  - Izquierda: Identidad `FACULTAD DE INGENIERÍA / INNOVACIÓN & EMPRENDIMIENTO`, separador vertical capilar y badge de estado del periodo (`2026-2 → 2027`).
  - Centro: Selector segmentado de vistas (`Lector`, `Mosaico [G]`, `Fichas`) + contador pill (`01 / 15`).
  - Derecha: Acciones rápidas (`Pantalla completa [F]`, `Exportar PDF / Imprimir`).
- **Lienzo central (`min-height: calc(100dvh - 4rem)`):**
  - En **Slide 01 (Portada)**: el componente `OrbitalHeroSection` ocupa el `100%` del fondo (`z-0`), un degradado de lectura `.hero__scrim` se superpone (`z-1`) y la capa editorial (`z-2`) usa una retícula `0.95fr / 1.05fr`: bloque izquierdo con logo institucional, kicker, titular monolítico en tres líneas (`Innovación y / emprendimiento / 2026–2027`), subtítulo y botones de acción (`Iniciar recorrido [ESPACIO →]` y `Ver índice [G]`). La columna derecha se deja libre para que la hélice orbital respire; el pie inferior documental se alinea a la izquierda y se recorta `172px` por la derecha para no chocar con la cápsula de navegación.
  - En **Slides 02–15**: Composición variable según la lámina (`7/5` asimétrico, matriz `3×3`, comparativo `6/6`, tablero `12` columnas para KPIs o Gantt).
- **Controles flotantes y pie de atajos:**
  - Cápsula flotante fija abajo a la derecha (`bottom-6 right-slide-pad`) con botones circulares `← | →`.
  - Barra de progreso milimétrica (`2px`) en la base y leyenda discreta de atajos (`[F] FULLSCREEN · [G] GRID OVERVIEW · [←/→] NAVEGACIÓN`).
- **Comportamiento responsivo (`< 1024px`):** El deck transiciona a flujo vertical con `scroll-snap-type: y proximity`. La portada pasa a una sola columna y el degradado de lectura rota a vertical (`180deg`); el núcleo orbital se recoloca en `50% × 80%` del lienzo para quedar debajo del bloque de texto.

### Named Rules
**The One-Screen Budget Rule.** En desktop (`1280×720` y `1440×900`), todo el contenido de un slide —gráfico, leyenda, fichas y espacios de foto— debe caber cómodamente en `100dvh` sin barra de scroll interna (salvo el explorador interactivo de fuentes cuando se muestra sin filtrar).

## Elevation & Depth

El sistema **no utiliza sombras paralelas pesadas en tarjetas de contenido estático**; la profundidad sobre el lienzo sólido se comunica mediante **capas tonales sólidas** (`#1D1F22` → `#25282C` → `#2E3237`) separadas por bordes capilares de `1px` (`#3E434A`).

### Named Rules
**The Tonal Layering Rule.** Para destacar un módulo sobre el lienzo estático se sube un escalón de gris (`Surface Slate` → `Surface Elevated`) y se refuerza su borde (`#3E434A` → `#5B626C`).
**The Translucent Chrome Exception.** Únicamente la barra superior (`64px`) y la cápsula de navegación inferior pueden emplear fondos grafito translúcidos (`90%` de opacidad) con `backdrop-filter: blur(12px)`. El lienzo orbital no usa paneles ni HUD: la legibilidad del texto se resuelve con el degradado `.hero__scrim`, de modo que ninguna superficie opaca tape las estelas.

## Shapes

Lenguaje geométrico preciso, de corte industrial y editorial:
- **Esquinas:** Radios mínimos casi rectos (`2px`–`4px` en tarjetas, botones CTA, selector de modos, barras de gráficos y slots fotográficos; `0px` en divisores y puntos de estatus de pie; `9999px` únicamente en la cápsula flotante de navegación, contador de láminas y puntos indicadores de pulso).
- **Contornos de evidencia fotográfica:** Borde discontinuo (`1px dashed #5B626C`) cuando el slot está vacío esperando foto; transición automática a borde sólido sutil (`1px solid #3E434A`) una vez cargada la fotografía real.
- **Barras de gráficos:** Tope plano (`0px` o `2px` superior máximo) para conservar lectura exacta contra las líneas horizontales de referencia.

## Components

### Kinetic Orbital Hero Canvas (`#gravity-canvas` — Componente Firma de Portada)
Animación interactiva de fondo exclusiva de la **Lámina 01 (Portada)** que materializa el ecosistema de innovación y emprendimiento de la Facultad de Ingeniería (con IngeniaTEC y el CIE como ejes articuladores) como un sistema gravitatorio minimalista en escala de grises:
- **Superficie:** `<canvas>` a pantalla completa detrás del contenido (`z-0`), escalado por `window.devicePixelRatio` con relleno base `#1D1F22`.
- **Campo estelar sutil:** `90` micropartículas (`0.4px`–`1.9px` de radio, opacidad aleatoria `0.2`–`0.7` en `#F2F3F5`) con deriva vertical muy lenta.
- **Núcleo central y paralaje:** Ubicado asimétricamente en desktop (`width * 0.72`, `height * 0.48`) y centrado en móvil (`width * 0.50`, `height * 0.65`), con oscilación senoidal suave (`±14px` X, `±10px` Y) más desplazamiento interpolado (`lerp 0.05`) según la posición del cursor. El núcleo combina un halo radial de `#FFFFFF` a `#1D1F22` (`95px`), un disco sólido blanco (`9.5px`) y un anillo capilar exterior (`15px`).
- **6 Órbitas elípticas y estelas:** Seis elipses concéntricas inclinadas (`tilt = 0.42`, radios `65, 110, 165, 230, 310, 400 px`) trazadas con línea discontinua (`setLineDash([3, 6])` en `rgba(62, 67, 74, 0.32)`), representando las **6 líneas tecnológicas** proyectadas para la Facultad. Cada cuerpo orbita a velocidad angular propia y deja una estela de `48` posiciones anteriores cuyo grosor y opacidad decaen suavemente.
- **Etiquetas de nodo y telemetría HUD:** Al menos dos nodos destacados muestran etiqueta monoespaciada (`LINEA_02`, `LINEA_05` o `NODE_2`, `NODE_5`) y la tarjeta HUD superior derecha actualiza en vivo el vector calculado y las coordenadas normalizadas del puntero (`-1.00..1.00`).
- **Rendimiento y accesibilidad:** Debe pausar el bucle `requestAnimationFrame` automáticamente cuando el usuario navega fuera del Slide 01 y renderizar un cuadro estático limpio si `prefers-reduced-motion: reduce` está activo.

### Top Header Bar & Mode Switcher
- **Estructura:** Cabecera fija `64px` (`bg-canvas-graphite/90 backdrop-blur-md`).
- **Mode Switcher:** Contenedor `Surface Slate` (`#25282C`) con tres vistas (`Lector`, `Mosaico [G]`, `Fichas`); la pestaña activa invierte a `#FFFFFF` con texto `#1D1F22`.
- **Slide Counter Pill:** Píldora `Surface Elevated` (`#2E3237`) con índice `01 / 14` en `JetBrains Mono`.

### Buttons & Floating Slide Capsule
- **CTA Primario (Portada):** Fondo `#FFFFFF`, texto `#1D1F22`, badge de atajo (`ESPACIO`) en grafito translúcido y flecha con micro-desplazamiento (`translateX(2px)`) al hacer `hover`; en `hover` puede invertir a `#2E3237` con texto `#FFFFFF`.
- **CTA Secundario:** Fondo `#25282C`, texto `#C2C7CF`, transiciona a `#373C42` con texto `#FFFFFF`.
- **Cápsula Flotante Inferior (`← | →`):** Contenedor `rgba(46, 50, 55, 0.90)` con `backdrop-blur-md`, forma pill (`9999px`), dos botones circulares de `32×32px` divididos por una línea vertical de `1px` (`#3E434A`).
- **Focus:** Anillo exterior nítido `2px solid #FFFFFF` con `outline-offset: 2px`.

### Filter Chips (KPIs y Evidencias)
- **Style:** Fondo `#25282C`, borde `1px solid #3E434A`, texto `#C2C7CF`, padding `6px 12px`, radio `2px`.
- **Active State:** Inversión total a fondo `#FFFFFF` con texto `#1D1F22` y peso `600`.

### KPI & Data Cards
- **Corner Style:** Esquinas precisas (`2px`–`4px` radius).
- **Background:** `#25282C` (`Surface Slate`) o `rgba(37, 40, 44, 0.90)` sobre el canvas de portada, con banda superior sutil de título (`bg-surface-elevated/40`).
- **Border:** `1px solid #3E434A`.
- **Internal Padding:** `20px` estándar (`24px` en tira KPI de portada, `16px` en grillas densas).

### Photo Evidence Slot (`<PhotoEvidenceSlot />` — Componente Firma de Evidencia)
Componente diseñado específicamente para reservar espacio de fotografías reales del usuario sin que el deck parezca incompleto:
- **Estado Vacío (Reserva activa):** Fondo `#212428` con patrón sutil de retícula arquitectónica (`rgba(255,255,255,0.03)`), marcas de esquina tipo visor de cámara (`8px` en L), etiqueta superior monoespaciada con el código de evidencia (`E-05`, `E-18`) y la ruta esperada del archivo (ej. `public/evidencias/innovatecnm-avante-01.png`), descripción sugerida de la foto y proporción fija (`aspect-ratio: 16/10` o `4/3`).
- **Estado Cargado (Cuando el usuario coloca la foto):** Renderiza la imagen real en sus colores originales con `object-fit: cover` y pie de foto inferior semitransparente en grafito (`rgba(29, 31, 34, 0.88)`). Al hacer clic, la abre en primer plano con `object-fit: contain` para mostrarla completa.

### Monochrome SVG Charts (Barras, Gantt, Embudo, Matrices)
- **Ejes y cuadrícula:** Líneas horizontales punteadas `#3E434A`; etiquetas en `JetBrains Mono` `11px` color `#8C939E`.
- **Tooltips interactivos:** Contenedor `#2E3237` con borde `#5B626C`, mostrando valores exactos, diferencia (`Meta Base` vs. `Meta Ampliada`) y fuente de verificación.
- **Animación de entrada:** Barras crecen desde la base con `cubic-bezier(0.22, 1, 0.36, 1)` en `450ms` al activar el slide (desactivado si `prefers-reduced-motion: reduce`).

## Do's and Don'ts

### Do:
- **Do** mantener el fondo maestro en Canvas Graphite (`#1D1F22`) y sus capas en la escala `#25282C`–`#373C42` para que el sitio se perciba gris grafito minimalista y nunca negro absoluto.
- **Do** usar la animación orbital `#gravity-canvas` en la portada (Slide 01) con pausa automática al salir de la lámina 01 y respeto estricto a `prefers-reduced-motion`.
- **Do** usar patrones SVG (achurado diagonal, punteado) además de tonos de gris cuando un gráfico compare dos o más series (ej. *Meta Base* vs. *Meta Ampliada*).
- **Do** reservar cada slot de foto con su nombre de archivo exacto, relación de aspecto y pie descriptivo para que el usuario solo tenga que copiar sus imágenes en `public/evidencias/`.
- **Do** rotular explícitamente qué cifras corresponden a **Resultados 2026-2** y cuáles a **Metas propuestas 2027**.

### Don't:
- **Don't** usar `#000000` (ni `#0c0e11` / `#111316`) como fondo de pantalla ni colores cromáticos (neones, azules, verdes) en gráficos, partículas o badges.
- **Don't** copiar cifras ficticias ni el título de ejemplo de `docs/site.md` (como `28`, `142`, `94.6%`, `KEPLER-7`, `IngeniaTEC Monolith` o `Space Mono`); el nombre oficial del sitio es **Innovación y Emprendimiento — Facultad de Ingeniería** y toda cifra debe provenir de `docs/`.
- **Don't** extender el `<canvas>` de partículas a las láminas analíticas (`02`–`14`), donde la lectura limpia de barras, Gantt y fotos exige quietud visual.
- **Don't** ocultar la barra de navegación ni romper el flujo por teclado (`←` / `→` / `Espacio` / `G` / `F`).
