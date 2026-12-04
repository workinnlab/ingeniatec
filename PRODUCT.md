# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

**Audiencia mixta, con dos trabajos distintos:**

- **Estudiantes de ingeniería de la Corporación Universitaria Americana** que quieren conocer el semillero, ver quién lo conforma y postularse para unirse. Llegan desde redes, voz a voz o la propia universidad, muchas veces desde el celular.
- **Audiencia institucional y académica** — directivos de facultad, docentes, pares evaluadores y aliados externos — que necesita ver evidencia del trabajo: equipo, líneas, portafolio de proyectos, madurez TRL y resultados del informe.

## Product Purpose

Sitio oficial del semillero de investigación **INGENIATEC**, adscrito a **WorkInnLab**, el laboratorio de innovación de la Corporación Universitaria Americana (Barranquilla, Colombia). Existe para dos fines de igual peso: captar nuevos miembros y documentar/publicar el ecosistema de innovación y su portafolio. El éxito combina postulaciones al semillero con exploración del banco de proyectos, las líneas de trabajo y los recursos de IA.

## Positioning

Un semillero que no se queda en la vitrina: combina formación práctica en prototipado (impresión 3D, electrónica, robótica, IoT, software) con un banco institucional de proyectos y madurez tecnológica, y con recursos propios de IA responsable. Es el punto donde el aprendizaje extracurricular, la evidencia institucional y el laboratorio WorkInnLab convergen en un mismo sitio.

## Operating Context

- El sitio es estático y se publica en GitHub Pages (`https://workinnlab.github.io/ingeniatec/`).
- Tres superficies conviven en el mismo producto:
  - `index.html`: portada del semillero — hero con terminal interactiva, nosotros, equipo, líneas de trabajo, galería de 9 fotografías, WorkInnLab, CTA y contacto.
  - `banco-proyectos.html`: banco institucional de proyectos de la Facultad de Ingeniería (14 proyectos registrados, distribución por TRL, fichas y enlaces a repositorios).
  - `rincon-ia.html`: "Rincón IA Responsable" — tutoriales de herramientas CLI de IA, MCPs y skills con enfoque ético para investigación.
- La navegación del hero se hace por comandos de terminal (`cd`, `help`, etc.), además del menú convencional.
- El contacto usa un formulario Formspree y la inscripción un Google Forms; no hay backend propio.
- El contenido se actualiza a mano en HTML; no hay CMS ni proceso de build.

## Capabilities and Constraints

- Stack existente: HTML5, Bootstrap 5.3.2, CSS propio y JavaScript vanilla. Sin framework, sin bundler, sin paso de compilación.
- Contenido congelado: textos, nombres, roles, fotografías, comandos, enlaces y datos de proyectos deben permanecer exactamente como están. El trabajo de diseño no puede reescribir ni resumir contenido.
- El banco de proyectos se renderiza desde un arreglo de datos en JavaScript dentro de `banco-proyectos.html`.
- Estructura de equipo actual: 8 miembros (2 coordinadores, 1 líder de semillero, 4 desarrolladores y 1 en robótica).
- Líneas de trabajo: 7 áreas con proyectos del portafolio 2026 (agrotecnología e IoT; IA y visión artificial; software y grafos; XR y patrimonio; robótica y fabricación; movilidad inteligente; sostenibilidad y economía circular).
- Datos de contacto publicados: sede Cosmos, Calle 72 # 41C-64, Barranquilla; +57 (605) 3851027 ext. 439; `direccioncie@americana.edu.co`.
- Restricción técnica: debe seguir funcionando como sitio estático servido desde GitHub Pages, sin dependencias de servidor.

## Brand Commitments

- Nombre y marca **INGENIATEC**, con la tilde y grafía exactas.
- Vínculo institucional explícito con la **Corporación Universitaria Americana** y con **WorkInnLab**; los logotipos institucionales y del semillero viven en `assets/logotipos/`.
- El contenido congelado es un compromiso de marca: no se inventan integrantes, proyectos, cifras, testimonios ni aliados.
- Voz en español colombiano, institucional pero cercana, orientada a estudiantes.

## Evidence on Hand

- Fotografías reales del equipo en `assets/team/` (8 retratos).
- Galería fotográfica real de 9 imágenes del semillero y sus actividades.
- Portafolio de 14 proyectos con datos reales, TRL, responsables y enlaces a repositorios en `banco-proyectos.html`.
- Informe de emprendimiento 2026-2 y plan estratégico 2027 como fuente de las líneas y cifras citadas (`docs/DESIGN.md`, `docs/PLAN_REDISENO_ESTILO_INFORME.md`).
- Recursos de IA documentados con enlaces oficiales en `rincon-ia.html`.
- Ausencias que no se deben fabricar: no hay testimonios, casos de éxito con métricas, clientes, precios ni certificaciones publicadas.

## Product Principles

1. **Evidencia antes que adorno.** Cada afirmación del sitio se respalda con contenido real ya existente: fotos, proyectos, datos, enlaces.
2. **Dos públicos, una misma verdad.** Estudiantes e institución deben encontrar lo que buscan sin que el sitio se bifurque en dos productos.
3. **El contenido manda.** El diseño sirve al contenido congelado; nunca lo reemplaza, resume ni inventa.
4. **Cero fricción técnica.** Sitio estático, rápido, responsive y funcional sin build ni servidor.
5. **La práctica se muestra practicando.** La terminal, el portafolio y los tutoriales son la prueba del enfoque hands-on del semillero.
