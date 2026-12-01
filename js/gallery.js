/* ========================================
   GALERÍA — ANILLO 3D (VANILLA)
   - Desktop: anillo con auto-rotación + arrastre
   - Móvil: grid
   - Conserva B/N → color y el lightbox
   ======================================== */
(() => {
    'use strict';

    const galleryData = [
        {
            src: 'assets/galeria/reunion1.jpg',
            title: 'Sesión de Ideación',
            desc: 'Equipo generando nuevas ideas para proyectos innovadores.',
            category: 'equipo',
            pos: '50% 42%'
        },
        {
            src: 'assets/galeria/muestra_proyectos.jpg',
            title: 'Muestra de Proyectos',
            desc: 'Exposición de prototipos y soluciones desarrolladas por el semillero.',
            category: 'proyectos',
            pos: '50% 50%'
        },
        {
            src: 'assets/galeria/caribebiz2026.jpg',
            title: 'CaribeBiz 2026',
            desc: 'Demostración de robótica e innovación en CaribeBiz 2026.',
            category: 'eventos',
            pos: '50% 45%'
        },
        {
            src: 'assets/galeria/clase_mecatronica.jpg',
            title: 'Laboratorio de Mecatrónica',
            desc: 'Formación práctica en robótica, electrónica y programación.',
            category: 'instalaciones',
            pos: '50% 50%'
        },
        {
            src: 'assets/galeria/conferenciasena2026.jpg',
            title: 'Conferencia SENA 2026',
            desc: 'Participación en la conferencia de tecnología e innovación del SENA.',
            category: 'eventos',
            pos: '50% 45%'
        },
        {
            src: 'assets/galeria/quijan2026.jpg',
            title: 'Quiján 2026',
            desc: 'Reconocimiento al equipo en la competencia Quiján 2026.',
            category: 'eventos',
            pos: '50% 45%'
        },
        {
            src: 'assets/galeria/redcolsi_2026.jpg',
            title: 'RedCOLSI 2026',
            desc: 'Encuentro nacional de semilleros de investigación.',
            category: 'eventos',
            pos: '50% 30%'
        },
        {
            src: 'assets/galeria/semana_ciencia_2026.jpg',
            title: 'Semana de la Ciencia 2026',
            desc: 'Jornada de divulgación científica y tecnológica.',
            category: 'eventos',
            pos: '50% 50%'
        },
        {
            src: 'assets/galeria/innovatechnm2025.jpg',
            title: 'Innovatec 2025',
            desc: 'Reconocimiento en la feria de innovación y tecnología.',
            category: 'eventos',
            pos: '50% 48%'
        }
    ];

    const categoryLabels = {
        equipo: 'Equipo',
        proyectos: 'Proyectos',
        instalaciones: 'Instalaciones',
        eventos: 'Eventos'
    };

    const section = document.getElementById('galeria');
    const stage = document.getElementById('galleryStage');
    const ring = document.getElementById('galleryRing');
    const grid = document.getElementById('galleryGrid');
    const empty = document.getElementById('galleryEmpty');
    const filtersEl = document.getElementById('galleryFilters');
    const counter = document.getElementById('ringCounter');
    const pauseBtn = document.getElementById('ringPause');
    const lightbox = document.getElementById('galleryLightbox');

    if (!section || !stage || !ring || !grid || !lightbox) return;

    const lightboxImage = document.getElementById('lightboxImage');
    const lightboxTitle = document.getElementById('lightboxTitle');
    const lightboxDesc = document.getElementById('lightboxDesc');

    const RING_QUERY = window.matchMedia('(min-width: 992px)');
    const REDUCE_MOTION = window.matchMedia('(prefers-reduced-motion: reduce)');
    const AUTO_SPEED = 3.5; // grados por segundo
    const AUTO_STEP = 3.5; // segundos entre avances del anillo
    const DRAG_SENSITIVITY = 0.32;
    const CLEAN_CLICK = 6; // px de tolerancia para distinguir clic de arrastre

    const state = {
        filter: 'all',
        items: [],
        mode: 'ring',
        rotation: 0,
        target: null,
        velocity: 0,
        dragging: false,
        paused: false,
        focused: false,
        angle: 90,
        phase: 45,
        radius: 0,
        cardW: 300,
        lastFocus: null,
        raf: null,
        lastTime: 0,
        moved: 0,
        dragEndAt: 0,
        autoWait: 0,
        lightboxIndex: 0
    };

    const pad = value => String(value).padStart(2, '0');
    const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

    function supports3D() {
        return !!(window.CSS && CSS.supports && CSS.supports('transform-style', 'preserve-3d'));
    }

    function useRing() {
        return RING_QUERY.matches && supports3D();
    }

    function filterItems() {
        return state.filter === 'all'
            ? galleryData.slice()
            : galleryData.filter(item => item.category === state.filter);
    }

    /* ---------- Filtros ---------- */
    function renderFilters() {
        const categories = Object.keys(categoryLabels).filter(category =>
            galleryData.some(item => item.category === category)
        );
        const buttons = [{ key: 'all', label: 'Todas' }].concat(
            categories.map(category => ({
                key: category,
                label: categoryLabels[category] || category
            }))
        );

        filtersEl.innerHTML = buttons.map(button => `
            <button type="button" class="gallery-filter${button.key === state.filter ? ' active' : ''}"
                data-filter="${button.key}" aria-pressed="${button.key === state.filter}">${button.label}</button>
        `).join('');
    }

    filtersEl.addEventListener('click', event => {
        const button = event.target.closest('.gallery-filter');
        if (!button) return;

        state.filter = button.dataset.filter;

        filtersEl.querySelectorAll('.gallery-filter').forEach(item => {
            const isActive = item.dataset.filter === state.filter;
            item.classList.toggle('active', isActive);
            item.setAttribute('aria-pressed', String(isActive));
        });

        render();
    });

    /* ---------- Grid (móvil) ---------- */
    function buildGrid() {
        grid.innerHTML = state.items.map((item, index) => `
            <button type="button" class="gallery-card" data-index="${index}"
                aria-label="Ampliar imagen: ${item.title}">
                <img src="${item.src}" alt="${item.title}" loading="lazy"
                    style="object-position: ${item.pos || 'center'}">
                <span class="gallery-card-tag">${categoryLabels[item.category] || item.category}</span>
                <span class="gallery-card-zoom" aria-hidden="true"><i class="bi bi-arrows-fullscreen"></i></span>
                <span class="gallery-card-caption">
                    <strong>${item.title}</strong>
                    <small>${item.desc}</small>
                </span>
            </button>
        `).join('');
    }

    grid.addEventListener('click', event => {
        const card = event.target.closest('.gallery-card');
        if (!card) return;
        openLightbox(Number(card.dataset.index));
    });

    /* ---------- Anillo (desktop) ---------- */
    function buildRing() {
        ring.innerHTML = state.items.map((item, index) => `
            <div class="ring-item" data-index="${index}">
                <button type="button" class="ring-card" data-index="${index}"
                    aria-label="Ampliar imagen: ${item.title}">
                    <span class="ring-card-media">
                        <img src="${item.src}" alt="${item.title}" loading="lazy" draggable="false"
                            style="object-position: ${item.pos || 'center'}">
                    </span>
                    <span class="ring-card-tag">${categoryLabels[item.category] || item.category}</span>
                    <span class="ring-card-caption">
                        <strong>${item.title}</strong>
                        <small>${item.desc}</small>
                    </span>
                </button>
            </div>
        `).join('');

        state.rotation = 0;
        state.target = null;
        state.velocity = 0;
        state.autoWait = 0;
        layoutRing();
    }

    function layoutRing() {
        const count = state.items.length;
        if (!count) return;

        const stageWidth = stage.clientWidth || section.clientWidth || 1200;
        const isCompact = count <= 4;
        const cardW = Math.round(clamp(
            stageWidth * (isCompact ? 0.5 : 0.385),
            isCompact ? 340 : 340,
            isCompact ? 660 : 520
        ));
        /* Con más fotos el radio crece y la perspectiva amplía la pareja;
           3000px evita que se salga del escenario al agrandar las tarjetas. */
        stage.style.perspective = isCompact ? '2200px' : '3000px';
        /* Con pocas fotos el radio debe ser ~mitad del ancho para que las
           tarjetas se toquen; si no, el cálculo por espaciado abre un hueco. */
        const spacing = isCompact ? 1.02 : 1.05;
        const minRadius = cardW * 0.5;
        const radius = count === 1
            ? 0
            : Math.max(
                Math.round(minRadius),
                Math.round((spacing * (cardW / 2)) / Math.tan(Math.PI / count))
            );

        state.cardW = cardW;
        state.radius = radius;
        state.angle = 360 / count;
        /* Con 4+ tarjetas la pareja se reparte alrededor del frente.
           Con 1-3 (o 2 opuestas) queda una tarjeta de frente. */
        state.phase = count >= 4 ? state.angle / 2 : 0;

        ring.style.setProperty('--ring-card-w', `${cardW}px`);
        section.classList.toggle('single-item', count < 2);

        Array.from(ring.children).forEach((item, index) => {
            item.style.transform =
                `rotateY(${index * state.angle + state.phase}deg) translateZ(${radius}px)`;
        });

        applyRotation();
    }

    function applyRotation() {
        const count = ring.children.length;
        if (!count) return;

        ring.style.transform = `rotateY(${state.rotation}deg)`;

        /* Con muchas fotos solo se muestra la pareja frontal: las tarjetas
           laterales se ocultan antes de tocarla. Con pocas se mantiene el
           degradado hacia los lados. */
        const useWindow = count >= 5;
        const limit = state.phase + Math.min(10, state.angle * 0.25);
        const fade = Math.max(1, limit - state.phase);

        for (let index = 0; index < count; index++) {
            const item = ring.children[index];
            let angle = (index * state.angle + state.phase + state.rotation) % 360;

            if (angle > 180) angle -= 360;
            if (angle < -180) angle += 360;

            const abs = Math.abs(angle);
            const opacity = useWindow
                ? clamp((limit - abs) / fade, 0, 1)
                : (abs <= 90 ? Math.max(0.35, 1 - abs / 150) : 0);
            const isFront = opacity > 0.02;

            item.style.opacity = String(opacity);
            item.style.zIndex = String(200 - Math.round(abs));
            item.style.pointerEvents = isFront ? '' : 'none';
            item.setAttribute('aria-hidden', isFront ? 'false' : 'true');

            const button = item.firstElementChild;
            if (button) button.tabIndex = isFront ? 0 : -1;
        }

        updateCounter();
    }

    function updateCounter() {
        const count = state.items.length;
        if (!count) {
            counter.textContent = '00 / 00';
            return;
        }

        let index = Math.round((-state.rotation - state.phase) / state.angle) % count;
        index = ((index % count) + count) % count;
        counter.textContent = `${pad(index + 1)} / ${pad(count)}`;
    }

    function step(direction) {
        if (state.items.length < 2) return;

        const base = state.target !== null
            ? state.target
            : Math.round(state.rotation / state.angle) * state.angle;

        state.target = base - direction * state.angle;
        state.velocity = 0;
        state.autoWait = 0;
    }

    function setPaused(paused) {
        state.paused = paused;
        pauseBtn.setAttribute('aria-pressed', String(paused));
        pauseBtn.setAttribute('aria-label', paused ? 'Reanudar rotación' : 'Pausar rotación');
        pauseBtn.innerHTML = `<i class="bi bi-${paused ? 'play-fill' : 'pause-fill'}"></i>`;
    }

    pauseBtn.addEventListener('click', () => setPaused(!state.paused));

    const prevBtn = document.getElementById('ringPrev');
    const nextBtn = document.getElementById('ringNext');
    if (prevBtn) prevBtn.addEventListener('click', () => step(-1));
    if (nextBtn) nextBtn.addEventListener('click', () => step(1));

    /* ---------- Animación ---------- */
    function tick(now) {
        const dt = state.lastTime ? Math.min(64, now - state.lastTime) / 1000 : 0;
        state.lastTime = now;

        let changed = false;

        if (state.target !== null) {
            const diff = state.target - state.rotation;

            if (Math.abs(diff) < 0.05) {
                state.rotation = state.target;
                state.target = null;
            } else {
                state.rotation += diff * Math.min(1, dt * 9);
            }
            changed = true;
        } else if (!state.dragging) {
            if (Math.abs(state.velocity) > 0.5) {
                state.rotation += state.velocity * dt;
                state.velocity *= Math.pow(0.08, dt);
                changed = true;
            } else {
                state.velocity = 0;

                const autoRotate = !state.paused
                    && !state.focused
                    && !REDUCE_MOTION.matches
                    && document.visibilityState === 'visible'
                    && lightbox.hidden;

                if (autoRotate && (state.items.length === 2 || state.items.length >= 5)) {
                    /* Con 2 fotos opuestas o con 5+ (pareja frontal) el giro
                       continuo deja el escenario a medias o amontona tarjetas.
                       Se avanza una posición cada pocos segundos. */
                    state.autoWait += dt;
                    if (state.autoWait >= AUTO_STEP) {
                        state.autoWait = 0;
                        step(1);
                    }
                } else if (autoRotate && state.items.length > 2) {
                    state.rotation += AUTO_SPEED * dt;
                    changed = true;
                } else {
                    state.autoWait = 0;
                }
            }
        }

        if (changed) applyRotation();
        state.raf = requestAnimationFrame(tick);
    }

    function startLoop() {
        if (state.raf !== null) return;
        state.lastTime = 0;
        state.raf = requestAnimationFrame(tick);
    }

    function stopLoop() {
        if (state.raf !== null) {
            cancelAnimationFrame(state.raf);
            state.raf = null;
        }
    }

    /* ---------- Arrastre ---------- */
    let dragStartX = 0;
    let dragStartRotation = 0;
    let lastDragX = 0;
    let lastDragTime = 0;

    function onPointerMove(event) {
        if (!state.dragging) return;

        const delta = event.clientX - dragStartX;
        state.moved = Math.max(state.moved, Math.abs(delta));
        state.rotation = dragStartRotation + delta * DRAG_SENSITIVITY;

        const now = performance.now();
        const elapsed = Math.max(1, now - lastDragTime);
        state.velocity = clamp(((event.clientX - lastDragX) / elapsed) * 1000 * DRAG_SENSITIVITY, -720, 720);

        lastDragX = event.clientX;
        lastDragTime = now;

        applyRotation();
    }

    function endDrag() {
        if (!state.dragging) return;

        state.dragging = false;
        stage.classList.remove('is-dragging');

        window.removeEventListener('pointermove', onPointerMove);
        window.removeEventListener('pointerup', endDrag);
        window.removeEventListener('pointercancel', endDrag);

        if (state.moved > CLEAN_CLICK) {
            state.target = Math.round(state.rotation / state.angle) * state.angle;
            state.velocity = 0;
            /* Marca el fin del arrastre para ignorar solo el clic que
               genera el propio gesto, no el siguiente clic real. */
            state.dragEndAt = performance.now();
        }

        state.moved = 0;
    }

    stage.addEventListener('pointerdown', event => {
        if (event.button !== 0 || state.mode !== 'ring') return;

        state.dragging = true;
        state.target = null;
        state.velocity = 0;
        state.moved = 0;

        dragStartX = lastDragX = event.clientX;
        dragStartRotation = state.rotation;
        lastDragTime = performance.now();

        stage.classList.add('is-dragging');

        window.addEventListener('pointermove', onPointerMove, { passive: true });
        window.addEventListener('pointerup', endDrag);
        window.addEventListener('pointercancel', endDrag);

        startLoop();
    });

    ring.addEventListener('click', event => {
        const card = event.target.closest('.ring-card');
        if (!card) return;

        /* El navegador emite un clic al soltar el arrastre; se ignora
           solo ese, no los clics posteriores. */
        if (performance.now() - state.dragEndAt < 250) return;

        openLightbox(Number(card.dataset.index));
    });

    /* ---------- Teclado ---------- */
    stage.addEventListener('keydown', event => {
        if (event.key === 'ArrowLeft') {
            event.preventDefault();
            step(-1);
        } else if (event.key === 'ArrowRight') {
            event.preventDefault();
            step(1);
        } else if (event.key === ' ' || event.key === 'Spacebar') {
            event.preventDefault();
            setPaused(!state.paused);
        }
    });

    stage.addEventListener('focusin', event => {
        /* El foco por ratón (arrastrar o clicar) no debe detener el avance;
           solo el foco de teclado, que es el que muestra el anillo. */
        state.focused = event.target.matches(':focus-visible');
    });
    stage.addEventListener('focusout', event => {
        if (!stage.contains(event.relatedTarget)) state.focused = false;
    });

    /* ---------- Lightbox ---------- */
    function openLightbox(index) {
        if (!state.items.length) return;

        if (lightbox.hidden) {
            state.lastFocus = document.activeElement;
        }

        const total = state.items.length;
        const safeIndex = ((index % total) + total) % total;
        const item = state.items[safeIndex];

        state.lightboxIndex = safeIndex;

        lightboxImage.src = item.src;
        lightboxImage.alt = item.title;
        lightboxTitle.textContent = item.title;
        lightboxDesc.textContent = item.desc;

        lightbox.hidden = false;
        document.body.classList.add('lightbox-open');
        document.getElementById('lightboxClose').focus();
    }

    function closeLightbox() {
        lightbox.hidden = true;
        document.body.classList.remove('lightbox-open');

        if (state.lastFocus && typeof state.lastFocus.focus === 'function') {
            state.lastFocus.focus();
        }
        /* Al cerrar el lightbox el foco vuelve a una tarjeta; no debe
           dejar la rotación detenida. */
        state.focused = false;
    }

    function stepLightbox(direction) {
        openLightbox(state.lightboxIndex + direction);
    }

    document.getElementById('lightboxClose').addEventListener('click', closeLightbox);
    document.getElementById('lightboxPrev').addEventListener('click', () => stepLightbox(-1));
    document.getElementById('lightboxNext').addEventListener('click', () => stepLightbox(1));

    lightbox.addEventListener('click', event => {
        if (event.target === lightbox) closeLightbox();
    });

    document.addEventListener('keydown', event => {
        if (lightbox.hidden) return;

        if (event.key === 'Escape') closeLightbox();
        else if (event.key === 'ArrowLeft') stepLightbox(-1);
        else if (event.key === 'ArrowRight') stepLightbox(1);
    });

    /* ---------- Render principal ---------- */
    function render() {
        state.mode = useRing() ? 'ring' : 'grid';
        state.items = filterItems();

        section.classList.toggle('mode-ring', state.mode === 'ring');
        section.classList.toggle('mode-grid', state.mode === 'grid');
        empty.hidden = state.items.length > 0;

        if (state.mode === 'ring') {
            grid.innerHTML = '';
            buildRing();
            startLoop();
        } else {
            stopLoop();
            ring.innerHTML = '';
            buildGrid();
        }
    }

    let resizeTimer = null;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => {
            const nextMode = useRing() ? 'ring' : 'grid';

            if (nextMode !== state.mode) {
                render();
            } else if (nextMode === 'ring') {
                layoutRing();
            }
        }, 150);
    });

    RING_QUERY.addEventListener('change', render);
    REDUCE_MOTION.addEventListener('change', () => {
        if (REDUCE_MOTION.matches) setPaused(true);
    });
    document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'visible') state.lastTime = 0;
    });

    renderFilters();
    setPaused(REDUCE_MOTION.matches);
    render();
})();
