/* Galería fotográfica en profundidad: WebGL2 en escritorio, grid accesible en móvil. */
(() => {
    'use strict';

    const galleryData = [
        { src: 'assets/galeria/reunion1.jpg', title: 'Sesión de Ideación', desc: 'Equipo generando nuevas ideas para proyectos innovadores.', category: 'equipo', pos: '50% 42%' },
        { src: 'assets/galeria/muestra_proyectos.jpg', title: 'Muestra de Proyectos', desc: 'Exposición de prototipos y soluciones desarrolladas por el semillero.', category: 'proyectos', pos: '50% 50%' },
        { src: 'assets/galeria/caribebiz2026.jpg', title: 'CaribeBiz 2026', desc: 'Demostración de robótica e innovación en CaribeBiz 2026.', category: 'eventos', pos: '50% 45%' },
        { src: 'assets/galeria/clase_mecatronica.jpg', title: 'Laboratorio de Mecatrónica', desc: 'Formación práctica en robótica, electrónica y programación.', category: 'instalaciones', pos: '50% 50%' },
        { src: 'assets/galeria/conferenciasena2026.jpg', title: 'Conferencia SENA 2026', desc: 'Participación en la conferencia de tecnología e innovación del SENA.', category: 'eventos', pos: '50% 45%' },
        { src: 'assets/galeria/quijan2026.jpg', title: 'Quiján 2026', desc: 'Reconocimiento al equipo en la competencia Quiján 2026.', category: 'eventos', pos: '50% 45%' },
        { src: 'assets/galeria/redcolsi_2026.jpg', title: 'RedCOLSI 2026', desc: 'Encuentro nacional de semilleros de investigación.', category: 'eventos', pos: '50% 30%' },
        { src: 'assets/galeria/semana_ciencia_2026.jpg', title: 'Semana de la Ciencia 2026', desc: 'Jornada de divulgación científica y tecnológica.', category: 'eventos', pos: '50% 50%' },
        { src: 'assets/galeria/innovatechnm2025.jpg', title: 'Innovatec 2025', desc: 'Reconocimiento en la feria de innovación y tecnología.', category: 'eventos', pos: '50% 48%' }
    ];
    const categoryLabels = {
        equipo: 'Equipo', proyectos: 'Proyectos', instalaciones: 'Instalaciones', eventos: 'Eventos'
    };
    const section = document.getElementById('galeria');
    const stage = document.getElementById('galleryStage');
    const canvas = document.getElementById('galleryCanvas');
    const grid = document.getElementById('galleryGrid');
    const empty = document.getElementById('galleryEmpty');
    const filtersEl = document.getElementById('galleryFilters');
    const counter = document.getElementById('ringCounter');
    const pauseBtn = document.getElementById('ringPause');
    const titleEl = document.getElementById('galleryActiveTitle');
    const descriptionEl = document.getElementById('galleryActiveDescription');
    const categoryEl = document.getElementById('galleryActiveCategory');
    const openBtn = document.getElementById('galleryOpen');
    const lightbox = document.getElementById('galleryLightbox');
    if (!section || !stage || !canvas || !grid || !lightbox) return;

    const desktopQuery = window.matchMedia('(min-width: 992px)');
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const state = {
        filter: 'all', items: [], mode: 'grid', activeIndex: -1, lightboxIndex: 0,
        lastFocus: null, manualPause: reduceMotion.matches,
        travel: 0, targetTravel: 0, lastInteraction: performance.now() - 3001,
        lastFrame: 0, raf: null, visible: false, dragging: false,
        dragStartX: 0, dragStartTravel: 0, dragDistance: 0, dragEndAt: 0,
        hoveredIndex: -1
    };
    const mod = (value, size) => ((value % size) + size) % size;
    const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
    const pad = value => String(value).padStart(2, '0');
    function makeIcon(name) {
        const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        const use = document.createElementNS('http://www.w3.org/2000/svg', 'use');
        svg.classList.add('gallery-ui-icon');
        svg.setAttribute('aria-hidden', 'true');
        use.setAttribute('href', `#gallery-icon-${name}`);
        svg.append(use);
        return svg;
    }
    const gl = canvas.getContext('webgl2', { alpha: true, antialias: true, powerPreference: 'low-power' });
    let renderer = null;

    function compileShader(type, source) {
        const shader = gl.createShader(type);
        gl.shaderSource(shader, source);
        gl.compileShader(shader);
        if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
            const error = gl.getShaderInfoLog(shader);
            gl.deleteShader(shader);
            throw new Error(error || 'No se pudo compilar el shader');
        }
        return shader;
    }

    function createRenderer() {
        if (!gl) return null;
        const vertexSource = `#version 300 es
            precision highp float;
            layout(location = 0) in vec2 aPosition;
            layout(location = 1) in vec2 aUv;
            uniform vec2 uScale;
            uniform vec2 uOffset;
            uniform float uDepth;
            uniform float uAspect;
            uniform float uTime;
            uniform float uForce;
            uniform float uHover;
            out vec2 vUv;
            void main() {
                vUv = aUv;
                vec2 local = aPosition * uScale;
                float curve = dot(aPosition, aPosition) * uForce * 0.34;
                float ripple = (sin(aPosition.x * 13.0 + uTime * 4.0)
                    + sin(aPosition.y * 10.0 - uTime * 3.0)) * abs(uForce) * 0.018;
                float wave = sin(aPosition.x * 10.0 + uTime * 8.0)
                    * smoothstep(-0.4, 0.5, aPosition.x) * uHover * 0.13;
                vec3 world = vec3(local + uOffset, uDepth - curve - ripple - wave);
                float f = 1.92098;
                float near = 0.1;
                float far = 100.0;
                gl_Position = vec4(world.x * f / uAspect, world.y * f,
                    (far + near) / (near - far) * world.z
                    + (2.0 * far * near) / (near - far), -world.z);
            }`;
        const fragmentSource = `#version 300 es
            precision highp float;
            uniform sampler2D uMap;
            uniform float uOpacity;
            uniform float uBlur;
            uniform float uHover;
            uniform float uActive;
            in vec2 vUv;
            out vec4 outColor;
            void main() {
                vec4 color = texture(uMap, vUv);
                if (uBlur > 0.08) {
                    vec2 texel = uBlur / vec2(textureSize(uMap, 0));
                    vec4 sum = vec4(0.0);
                    float weightSum = 0.0;
                    for (int x = -2; x <= 2; x++) {
                        for (int y = -2; y <= 2; y++) {
                            float weight = 1.0 / (1.0 + length(vec2(float(x), float(y))));
                            sum += texture(uMap, clamp(vUv + vec2(float(x), float(y))
                                * texel, vec2(0.0), vec2(1.0))) * weight;
                            weightSum += weight;
                        }
                    }
                    color = sum / weightSum;
                }
                float gray = dot(color.rgb, vec3(0.2126, 0.7152, 0.0722));
                color.rgb = mix(vec3(gray), color.rgb, max(0.42, max(uHover, uActive)));
                outColor = vec4(color.rgb, color.a * uOpacity);
            }`;
        const program = gl.createProgram();
        const vertex = compileShader(gl.VERTEX_SHADER, vertexSource);
        const fragment = compileShader(gl.FRAGMENT_SHADER, fragmentSource);
        gl.attachShader(program, vertex);
        gl.attachShader(program, fragment);
        gl.linkProgram(program);
        gl.deleteShader(vertex);
        gl.deleteShader(fragment);
        if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
            throw new Error(gl.getProgramInfoLog(program) || 'No se pudo enlazar el shader');
        }

        const vertices = [];
        const indices = [];
        const segments = 32;
        for (let y = 0; y <= segments; y++) {
            for (let x = 0; x <= segments; x++) {
                vertices.push(x / segments - 0.5, y / segments - 0.5, x / segments, y / segments);
            }
        }
        for (let y = 0; y < segments; y++) {
            for (let x = 0; x < segments; x++) {
                const a = y * (segments + 1) + x;
                indices.push(a, a + 1, a + segments + 1, a + 1, a + segments + 2, a + segments + 1);
            }
        }
        const vao = gl.createVertexArray();
        gl.bindVertexArray(vao);
        const vertexBuffer = gl.createBuffer();
        gl.bindBuffer(gl.ARRAY_BUFFER, vertexBuffer);
        gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(vertices), gl.STATIC_DRAW);
        gl.enableVertexAttribArray(0);
        gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 16, 0);
        gl.enableVertexAttribArray(1);
        gl.vertexAttribPointer(1, 2, gl.FLOAT, false, 16, 8);
        const indexBuffer = gl.createBuffer();
        gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, indexBuffer);
        gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(indices), gl.STATIC_DRAW);
        gl.bindVertexArray(null);

        gl.useProgram(program);
        gl.uniform1i(gl.getUniformLocation(program, 'uMap'), 0);
        gl.enable(gl.BLEND);
        gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
        gl.disable(gl.DEPTH_TEST);
        return {
            program, vao, indexCount: indices.length,
            uniforms: Object.fromEntries(['uScale', 'uOffset', 'uDepth', 'uAspect', 'uTime',
                'uForce', 'uHover', 'uActive', 'uOpacity', 'uBlur']
                .map(name => [name, gl.getUniformLocation(program, name)])),
            textures: new Map()
        };
    }

    try {
        renderer = createRenderer();
    } catch (error) {
        console.warn('Galería 3D no disponible:', error);
    }

    function textureFor(item) {
        if (!renderer) return null;
        if (renderer.textures.has(item.src)) return renderer.textures.get(item.src);
        const texture = gl.createTexture();
        gl.bindTexture(gl.TEXTURE_2D, texture);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA,
            gl.UNSIGNED_BYTE, new Uint8Array([46, 50, 55, 255]));
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
        const record = { texture, aspect: 1.5, ready: false };
        renderer.textures.set(item.src, record);
        const image = new Image();
        image.onload = () => {
            if (!renderer) return;
            record.aspect = image.naturalWidth / image.naturalHeight;
            try {
                gl.bindTexture(gl.TEXTURE_2D, texture);
                gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
                gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);
                record.ready = true;
                draw();
            } catch (error) {
                // file:// restringe subir imágenes locales a WebGL; el grid sigue disponible.
                renderer = null;
                render();
            }
        };
        image.onerror = () => { record.ready = false; };
        image.src = item.src;
        return record;
    }

    function planeAt(index, count) {
        const progress = mod(index / count - state.travel + 0.12, 1);
        const lanesX = [-4.8, 0, 4.8, -2.6, 2.6];
        const lanesY = [0.55, -0.45, 0.6, -0.85, 0.8];
        return {
            index, progress,
            x: lanesX[index % lanesX.length] * (1 + Math.max(0, progress - 0.12) * 1.5),
            y: lanesY[index % lanesY.length],
            z: -4 - progress * 24,
            opacity: clamp((progress - 0.015) / 0.105, 0, 1)
                * clamp((0.98 - progress) / 0.2, 0, 1)
                * Math.exp(-5 * Math.max(0, progress - 0.12)),
            blur: progress < 0.12 ? (0.12 - progress) * 19
                : progress > 0.78 ? (progress - 0.78) * 12 : 0
        };
    }

    function resizeCanvas() {
        if (!renderer || state.mode !== 'depth') return;
        const bounds = canvas.getBoundingClientRect();
        const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
        const width = Math.max(1, Math.round(bounds.width * pixelRatio));
        const height = Math.max(1, Math.round(bounds.height * pixelRatio));
        if (canvas.width !== width || canvas.height !== height) {
            canvas.width = width;
            canvas.height = height;
        }
        gl.viewport(0, 0, width, height);
        draw();
    }

    function draw() {
        if (!renderer || state.mode !== 'depth' || !canvas.width) return;
        gl.clearColor(0, 0, 0, 0);
        gl.clear(gl.COLOR_BUFFER_BIT);
        gl.useProgram(renderer.program);
        gl.bindVertexArray(renderer.vao);
        gl.uniform1f(renderer.uniforms.uAspect, canvas.width / canvas.height);
        gl.uniform1f(renderer.uniforms.uTime, performance.now() / 1000);
        gl.uniform1f(renderer.uniforms.uForce, clamp(state.targetTravel - state.travel, -0.1, 0.1) * 8);
        const planes = state.items.map((_, index) => planeAt(index, state.items.length))
            .filter(plane => plane.opacity > 0.01)
            .sort((a, b) => a.z - b.z);
        for (const plane of planes) {
            const item = state.items[plane.index];
            const record = textureFor(item);
            if (!record || !record.ready) continue;
            const scaleY = 4.8 * (1 - 0.75 * plane.progress);
            gl.activeTexture(gl.TEXTURE0);
            gl.bindTexture(gl.TEXTURE_2D, record.texture);
            gl.uniform2f(renderer.uniforms.uScale, scaleY * Math.min(record.aspect, 2.1), scaleY);
            gl.uniform2f(renderer.uniforms.uOffset, plane.x, plane.y);
            gl.uniform1f(renderer.uniforms.uDepth, plane.z);
            gl.uniform1f(renderer.uniforms.uOpacity, plane.opacity);
            gl.uniform1f(renderer.uniforms.uBlur, plane.blur);
            gl.uniform1f(renderer.uniforms.uHover, state.hoveredIndex === plane.index ? 1 : 0);
            gl.uniform1f(renderer.uniforms.uActive, state.activeIndex === plane.index ? 1 : 0);
            gl.drawElements(gl.TRIANGLES, renderer.indexCount, gl.UNSIGNED_SHORT, 0);
        }
        gl.bindVertexArray(null);
    }

    function setActive(index) {
        if (!state.items.length) return;
        const safeIndex = mod(index, state.items.length);
        if (safeIndex === state.activeIndex) return;
        state.activeIndex = safeIndex;
        const item = state.items[safeIndex];
        titleEl.textContent = item.title;
        descriptionEl.textContent = item.desc;
        categoryEl.textContent = categoryLabels[item.category] || item.category;
        counter.textContent = `${pad(safeIndex + 1)} / ${pad(state.items.length)}`;
        openBtn.setAttribute('aria-label', `Ampliar imagen: ${item.title}`);
    }

    function tick(now) {
        state.raf = null;
        if (state.mode !== 'depth' || !state.visible || document.hidden) return;
        const delta = state.lastFrame ? Math.min((now - state.lastFrame) / 1000, 0.05) : 0;
        state.lastFrame = now;
        if (!state.manualPause && !reduceMotion.matches
            && now - state.lastInteraction > 3000 && lightbox.hidden && !state.dragging
            && state.items.length > 1) {
            state.targetTravel += delta * 0.028;
        }
        state.travel += (state.targetTravel - state.travel) * Math.min(1, delta * 7);
        if (Math.abs(state.travel) > 1000) {
            const cycles = Math.trunc(state.travel);
            state.travel -= cycles;
            state.targetTravel -= cycles;
        }
        setActive(Math.round(state.travel * state.items.length));
        draw();
        state.raf = requestAnimationFrame(tick);
    }

    function startLoop() {
        if (state.raf !== null || state.mode !== 'depth' || !state.visible || document.hidden) return;
        state.lastFrame = 0;
        state.raf = requestAnimationFrame(tick);
    }

    function stopLoop() {
        if (state.raf !== null) cancelAnimationFrame(state.raf);
        state.raf = null;
        state.lastFrame = 0;
    }

    function interact(amount) {
        if (state.items.length < 2) return;
        state.targetTravel += amount;
        state.lastInteraction = performance.now();
        startLoop();
    }

    function step(direction) {
        if (!state.items.length) return;
        const next = Math.round(state.targetTravel * state.items.length) + direction;
        state.targetTravel = next / state.items.length;
        state.lastInteraction = performance.now();
        startLoop();
    }

    function pickImage(event) {
        const bounds = canvas.getBoundingClientRect();
        const x = event.clientX - bounds.left;
        const y = event.clientY - bounds.top;
        const aspect = bounds.width / bounds.height;
        const f = 1.92098;
        const planes = state.items.map((_, index) => planeAt(index, state.items.length))
            .filter(plane => plane.opacity > 0.15)
            .sort((a, b) => b.z - a.z);
        for (const plane of planes) {
            const texture = textureFor(state.items[plane.index]);
            const scaleY = 4.8 * (1 - 0.75 * plane.progress);
            const width = scaleY * Math.min(texture?.aspect || 1.5, 2.1);
            const centerX = bounds.width * (1 + plane.x * f / (aspect * -plane.z)) / 2;
            const centerY = bounds.height * (1 - plane.y * f / -plane.z) / 2;
            const halfWidth = width * f / (aspect * -plane.z) * bounds.width / 4;
            const halfHeight = scaleY * f / -plane.z * bounds.height / 4;
            if (Math.abs(x - centerX) <= halfWidth && Math.abs(y - centerY) <= halfHeight) {
                return plane.index;
            }
        }
        return -1;
    }

    function renderFilters() {
        const filters = [{ key: 'all', label: 'Todas' }, ...Object.entries(categoryLabels)
            .filter(([key]) => galleryData.some(item => item.category === key))
            .map(([key, label]) => ({ key, label }))];
        filtersEl.replaceChildren(...filters.map(({ key, label }) => {
            const button = document.createElement('button');
            button.type = 'button';
            button.className = 'gallery-filter' + (key === state.filter ? ' active' : '');
            button.dataset.filter = key;
            button.setAttribute('aria-pressed', String(key === state.filter));
            button.append(makeIcon(key), document.createTextNode(label));
            return button;
        }));
    }

    function buildGrid() {
        grid.replaceChildren(...state.items.map((item, index) => {
            const button = document.createElement('button');
            button.type = 'button';
            button.className = 'gallery-card';
            button.dataset.index = index;
            button.setAttribute('aria-label', `Ampliar imagen: ${item.title}`);
            const image = document.createElement('img');
            image.src = item.src;
            image.alt = item.title;
            image.loading = 'lazy';
            image.style.objectPosition = item.pos || 'center';
            const tag = document.createElement('span');
            tag.className = 'gallery-card-tag';
            tag.textContent = categoryLabels[item.category] || item.category;
            const zoom = document.createElement('span');
            zoom.className = 'gallery-card-zoom';
            zoom.setAttribute('aria-hidden', 'true');
            zoom.append(makeIcon('expand'));
            const caption = document.createElement('span');
            caption.className = 'gallery-card-caption';
            const title = document.createElement('strong');
            title.textContent = item.title;
            const description = document.createElement('small');
            description.textContent = item.desc;
            caption.append(title, description);
            button.append(image, tag, zoom, caption);
            return button;
        }));
    }

    function render() {
        const nextItems = state.filter === 'all'
            ? galleryData.slice() : galleryData.filter(item => item.category === state.filter);
        state.items = nextItems;
        state.mode = renderer && desktopQuery.matches ? 'depth' : 'grid';
        state.travel = 0;
        state.targetTravel = 0;
        state.activeIndex = -1;
        state.hoveredIndex = -1;
        section.classList.toggle('mode-depth', state.mode === 'depth');
        section.classList.toggle('mode-grid', state.mode === 'grid');
        empty.hidden = nextItems.length > 0;
        if (state.mode === 'depth') {
            grid.replaceChildren();
            nextItems.forEach(textureFor);
            setActive(0);
            resizeCanvas();
            startLoop();
        } else {
            stopLoop();
            buildGrid();
        }
        document.getElementById('ringPrev').disabled = nextItems.length < 2;
        document.getElementById('ringNext').disabled = nextItems.length < 2;
    }

    function setPaused(paused) {
        state.manualPause = paused;
        pauseBtn.setAttribute('aria-pressed', String(paused));
        pauseBtn.setAttribute('aria-label', paused ? 'Reanudar rotación' : 'Pausar rotación');
        pauseBtn.replaceChildren(makeIcon(paused ? 'play' : 'pause'));
    }

    function openLightbox(index) {
        if (!state.items.length) return;
        if (lightbox.hidden) state.lastFocus = document.activeElement;
        const safeIndex = mod(index, state.items.length);
        const item = state.items[safeIndex];
        state.lightboxIndex = safeIndex;
        document.getElementById('lightboxImage').src = item.src;
        document.getElementById('lightboxImage').alt = item.title;
        document.getElementById('lightboxTitle').textContent = item.title;
        document.getElementById('lightboxDesc').textContent = item.desc;
        lightbox.hidden = false;
        document.body.classList.add('lightbox-open');
        document.getElementById('lightboxClose').focus();
    }

    function closeLightbox() {
        lightbox.hidden = true;
        document.body.classList.remove('lightbox-open');
        if (state.lastFocus && typeof state.lastFocus.focus === 'function') state.lastFocus.focus();
        state.lastInteraction = performance.now();
    }

    filtersEl.addEventListener('click', event => {
        const button = event.target.closest('.gallery-filter');
        if (!button) return;
        state.filter = button.dataset.filter;
        renderFilters();
        render();
    });
    grid.addEventListener('click', event => {
        const card = event.target.closest('.gallery-card');
        if (card) openLightbox(Number(card.dataset.index));
    });
    stage.addEventListener('wheel', event => {
        if (state.mode !== 'depth' || !state.items.length) return;
        event.preventDefault();
        interact(clamp(event.deltaY, -500, 500) * 0.00065);
    }, { passive: false });
    stage.addEventListener('keydown', event => {
        if (state.mode !== 'depth') return;
        if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
            event.preventDefault(); step(-1);
        } else if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
            event.preventDefault(); step(1);
        } else if (event.key === 'Enter') {
            event.preventDefault(); openLightbox(state.activeIndex);
        } else if (event.key === ' ' || event.key === 'Spacebar') {
            event.preventDefault(); setPaused(!state.manualPause);
        }
    });
    canvas.addEventListener('pointerdown', event => {
        if (state.mode !== 'depth' || event.button !== 0) return;
        state.dragging = true;
        state.dragStartX = event.clientX;
        state.dragStartTravel = state.targetTravel;
        state.dragDistance = 0;
        canvas.setPointerCapture(event.pointerId);
        state.lastInteraction = performance.now();
    });
    canvas.addEventListener('pointermove', event => {
        if (state.mode !== 'depth') return;
        if (state.dragging) {
            const dx = event.clientX - state.dragStartX;
            state.dragDistance = Math.max(state.dragDistance, Math.abs(dx));
            state.targetTravel = state.dragStartTravel - dx / Math.max(canvas.clientWidth, 1) * 0.7;
            state.lastInteraction = performance.now();
        } else {
            state.hoveredIndex = pickImage(event);
            canvas.style.cursor = state.hoveredIndex >= 0 ? 'zoom-in' : 'grab';
        }
    });
    function finishDrag(event) {
        if (!state.dragging) return;
        state.dragging = false;
        if (canvas.hasPointerCapture(event.pointerId)) canvas.releasePointerCapture(event.pointerId);
        if (state.dragDistance > 6) state.dragEndAt = performance.now();
    }
    canvas.addEventListener('pointerup', finishDrag);
    canvas.addEventListener('pointercancel', finishDrag);
    canvas.addEventListener('pointerleave', () => { state.hoveredIndex = -1; });
    canvas.addEventListener('click', event => {
        if (performance.now() - state.dragEndAt < 250) return;
        const picked = pickImage(event);
        if (picked >= 0) openLightbox(picked);
    });
    openBtn.addEventListener('click', () => openLightbox(state.activeIndex));
    document.getElementById('ringPrev').addEventListener('click', () => step(-1));
    document.getElementById('ringNext').addEventListener('click', () => step(1));
    pauseBtn.addEventListener('click', () => setPaused(!state.manualPause));
    document.getElementById('lightboxClose').addEventListener('click', closeLightbox);
    document.getElementById('lightboxPrev').addEventListener('click', () => openLightbox(state.lightboxIndex - 1));
    document.getElementById('lightboxNext').addEventListener('click', () => openLightbox(state.lightboxIndex + 1));
    lightbox.addEventListener('click', event => { if (event.target === lightbox) closeLightbox(); });
    document.addEventListener('keydown', event => {
        if (lightbox.hidden) return;
        if (event.key === 'Escape') closeLightbox();
        else if (event.key === 'ArrowLeft') openLightbox(state.lightboxIndex - 1);
        else if (event.key === 'ArrowRight') openLightbox(state.lightboxIndex + 1);
    });

    if (window.IntersectionObserver) {
        const observer = new IntersectionObserver(entries => {
            state.visible = entries[0].isIntersecting;
            if (state.visible) startLoop(); else stopLoop();
        }, { threshold: 0.01 });
        observer.observe(stage);
    } else {
        state.visible = true;
    }
    if (window.ResizeObserver) new ResizeObserver(resizeCanvas).observe(stage);
    window.addEventListener('resize', () => { if (state.mode === 'depth') resizeCanvas(); });
    desktopQuery.addEventListener('change', render);
    reduceMotion.addEventListener('change', () => setPaused(reduceMotion.matches));
    document.addEventListener('visibilitychange', () => {
        if (document.hidden) stopLoop(); else startLoop();
    });
    canvas.addEventListener('webglcontextlost', event => {
        event.preventDefault();
        renderer = null;
        render();
    });
    canvas.addEventListener('webglcontextrestored', () => {
        try { renderer = createRenderer(); } catch (error) { renderer = null; }
        render();
    });

    renderFilters();
    setPaused(reduceMotion.matches);
    render();
})();
