/* Adaptación para la portada estática del movimiento orbital del informe 2026–2027.
   El canvas es decorativo: no captura puntero ni modifica la terminal. */
(() => {
    const canvas = document.getElementById('heroOrbital');
    const host = document.getElementById('inicio');
    if (!canvas || !host) return;
    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    const labels = [
        'Agrotecnología e IoT',
        'IA y visión artificial',
        'Software y grafos',
        'XR y patrimonio',
        'Robótica y fabricación',
        'Movilidad inteligente',
        'Sostenibilidad y economía circular',
    ];
    const shades = ['#fff', '#f2f3f5', '#d5d9df', '#bfc5ce', '#a8b0ba', '#e2e2e6'];
    const bodies = Array.from({ length: 20 }, (_, i) => ({
        label: labels[i] || '',
        radius: .62 + i * .115,
        eccentricity: .06 + (i % 4) * .035,
        tilt: (12 + i * 19 % 58) * Math.PI / 180,
        node: (i * 79 % 360) * Math.PI / 180,
        phase: (i * 137.5 % 360) * Math.PI / 180,
        shade: shades[i % shades.length],
        size: i < labels.length ? 2.7 : 2.1,
    }));

    let seed = 0xc0ffee;
    const random = () => {
        seed += 0x6d2b79f5;
        let value = seed;
        value = Math.imul(value ^ value >>> 15, value | 1);
        value ^= value + Math.imul(value ^ value >>> 7, value | 61);
        return ((value ^ value >>> 14) >>> 0) / 4294967296;
    };
    const stars = Array.from({ length: 360 }, () => ({
        x: random(), y: random(), size: .25 + random() * 1.1, opacity: .12 + random() * .42,
    }));

    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let width = 1;
    let height = 1;
    let ratio = 1;
    let time = 1.7;
    let lastFrame = 0;
    let frame = 0;
    let visible = true;
    let pointerX = 0;
    let pointerY = 0;
    let cameraX = 0;
    let cameraY = 0;

    function resize() {
        const rect = host.getBoundingClientRect();
        width = Math.max(1, rect.width);
        height = Math.max(1, rect.height);
        ratio = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = Math.round(width * ratio);
        canvas.height = Math.round(height * ratio);
        ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
        render();
    }

    function position(body, year) {
        const orbit = Math.pow(body.radius, .62);
        const mean = body.phase + year * Math.PI * 2 / Math.pow(orbit, 1.5);
        const radius = orbit * (1 - body.eccentricity * body.eccentricity) /
            (1 + body.eccentricity * Math.cos(mean));
        const x = radius * Math.cos(mean);
        const y = radius * Math.sin(mean);
        const node = body.node + cameraX * .12;
        const tilt = body.tilt + cameraY * .09;
        return {
            x: x * Math.cos(node) - y * Math.sin(node),
            y: (x * Math.sin(node) + y * Math.cos(node)) * Math.cos(tilt),
            depth: y * Math.sin(tilt),
        };
    }

    function project(point) {
        const compact = width < 760;
        const centreX = width * (compact ? .5 : .72);
        const centreY = height * (compact ? .68 : .48);
        const scale = Math.min(width * (compact ? .22 : .15), height * .31);
        const perspective = 1 + point.depth * .095;
        return { x: centreX + point.x * scale * perspective,
            y: centreY + point.y * scale * perspective, depth: point.depth };
    }

    function render() {
        ctx.fillStyle = '#1d1f22';
        ctx.fillRect(0, 0, width, height);
        for (const star of stars) {
            ctx.fillStyle = `rgba(255,255,255,${star.opacity})`;
            ctx.beginPath();
            ctx.arc(star.x * width, star.y * height, star.size, 0, Math.PI * 2);
            ctx.fill();
        }

        const core = project({ x: 0, y: 0, depth: 0 });
        const halo = ctx.createRadialGradient(core.x, core.y, 0, core.x, core.y, Math.min(width, height) * .27);
        halo.addColorStop(0, 'rgba(255,255,255,.13)');
        halo.addColorStop(.4, 'rgba(255,255,255,.035)');
        halo.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.fillStyle = halo;
        ctx.fillRect(0, 0, width, height);

        const shots = [];
        for (const body of bodies) {
            ctx.beginPath();
            for (let step = 0; step <= 45; step++) {
                const point = project(position(body, time - 1.8 + step * 1.8 / 45));
                if (!step) ctx.moveTo(point.x, point.y);
                else ctx.lineTo(point.x, point.y);
            }
            ctx.strokeStyle = body.shade;
            ctx.globalAlpha = body.label ? .44 : .25;
            ctx.lineWidth = body.label ? 1.15 : .7;
            ctx.stroke();
            ctx.globalAlpha = 1;
            shots.push({ body, point: project(position(body, time)) });
        }

        ctx.beginPath();
        ctx.arc(core.x, core.y, 15, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(255,255,255,.54)';
        ctx.lineWidth = 1;
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(core.x, core.y, 3, 0, Math.PI * 2);
        ctx.fillStyle = '#fff';
        ctx.fill();

        shots.sort((a, b) => a.point.depth - b.point.depth);
        for (const { body, point } of shots) {
            ctx.beginPath();
            ctx.arc(point.x, point.y, body.size, 0, Math.PI * 2);
            ctx.fillStyle = body.shade;
            ctx.fill();
            if (body.label && point.x > 0 && point.x < width - 100 && point.y > 26 && point.y < height - 20) {
                ctx.fillStyle = '#c2c7cf';
                ctx.font = '600 11px "Public Sans", system-ui, sans-serif';
                ctx.fillText(body.label, point.x + 9, point.y + 4);
            }
        }
    }

    function tick(timestamp) {
        if (!visible || document.hidden || motion.matches) { frame = 0; return; }
        if (lastFrame) time += Math.min(50, timestamp - lastFrame) / 22000;
        lastFrame = timestamp;
        cameraX += (pointerX - cameraX) * .035;
        cameraY += (pointerY - cameraY) * .035;
        render();
        frame = requestAnimationFrame(tick);
    }
    function resume() {
        if (frame || !visible || document.hidden || motion.matches) return;
        lastFrame = 0;
        frame = requestAnimationFrame(tick);
    }
    function pause() { if (frame) cancelAnimationFrame(frame); frame = 0; }

    host.addEventListener('pointermove', event => {
        const bounds = host.getBoundingClientRect();
        pointerX = (event.clientX - bounds.left) / bounds.width * 2 - 1;
        pointerY = (event.clientY - bounds.top) / bounds.height * 2 - 1;
    }, { passive: true });
    host.addEventListener('pointerleave', () => { pointerX = 0; pointerY = 0; });
    document.addEventListener('visibilitychange', () => document.hidden ? pause() : resume());
    motion.addEventListener('change', () => { if (motion.matches) { pause(); render(); } else resume(); });
    const visibility = new IntersectionObserver(entries => {
        visible = entries[0].isIntersecting;
        visible ? resume() : pause();
    });
    visibility.observe(host);
    new ResizeObserver(resize).observe(host);
    resize();
    resume();
})();
