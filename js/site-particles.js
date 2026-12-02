/* Micropartículas discretas para el fondo de todas las páginas.
   No reciben eventos y se detienen al ocultar la pestaña. */
(() => {
    const canvas = document.getElementById('siteParticles');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const particles = [];
    let width = 1;
    let height = 1;
    let pixelRatio = 1;
    let frame = 0;
    let lastTime = 0;
    let seed = 0x1a2b3c4d;

    function random() {
        seed += 0x6d2b79f5;
        let value = seed;
        value = Math.imul(value ^ value >>> 15, value | 1);
        value ^= value + Math.imul(value ^ value >>> 7, value | 61);
        return ((value ^ value >>> 14) >>> 0) / 4294967296;
    }

    function resize() {
        width = Math.max(1, window.innerWidth);
        height = Math.max(1, window.innerHeight);
        pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = Math.round(width * pixelRatio);
        canvas.height = Math.round(height * pixelRatio);
        ctx.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

        particles.length = 0;
        const count = Math.min(165, Math.max(55, Math.round(width * height / 8500)));
        for (let index = 0; index < count; index++) {
            particles.push({
                x: random() * width,
                y: random() * height,
                radius: .35 + random() * .85,
                opacity: .1 + random() * .28,
                vx: (random() - .5) * 3.5,
                vy: -(1.5 + random() * 5),
            });
        }
        draw();
    }

    function draw() {
        ctx.clearRect(0, 0, width, height);
        for (const particle of particles) {
            ctx.fillStyle = `rgba(242,243,245,${particle.opacity})`;
            ctx.beginPath();
            ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    function animate(now) {
        if (document.hidden || reducedMotion.matches) { frame = 0; return; }
        const seconds = lastTime ? Math.min((now - lastTime) / 1000, .05) : 0;
        lastTime = now;
        for (const particle of particles) {
            particle.x += particle.vx * seconds;
            particle.y += particle.vy * seconds;
            if (particle.y < -2) particle.y = height + 2;
            if (particle.x < -2) particle.x = width + 2;
            if (particle.x > width + 2) particle.x = -2;
        }
        draw();
        frame = requestAnimationFrame(animate);
    }

    function pause() {
        if (frame) cancelAnimationFrame(frame);
        frame = 0;
        lastTime = 0;
    }
    function resume() {
        if (!frame && !document.hidden && !reducedMotion.matches) {
            frame = requestAnimationFrame(animate);
        }
    }

    window.addEventListener('resize', resize, { passive: true });
    document.addEventListener('visibilitychange', () => document.hidden ? pause() : resume());
    reducedMotion.addEventListener('change', () => {
        if (reducedMotion.matches) { pause(); draw(); }
        else resume();
    });
    resize();
    resume();
})();
