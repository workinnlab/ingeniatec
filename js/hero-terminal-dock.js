/* Controles de la ventana de terminal del hero:
   minimizar a tarjeta arrastrable, ocultar y maximizar. */
(() => {
    'use strict';

    const hero = document.getElementById('inicio');
    if (!hero) return;

    const terminalRoot = hero.querySelector('.hero-terminal');
    const terminalWindow = document.getElementById('hero-terminal-window');
    const terminalBody = terminalWindow?.querySelector('.immersive-body');
    const dragHandle = terminalWindow?.querySelector('[data-terminal-drag-handle]');
    const minimizeButton = hero.querySelector('[data-terminal-action="minimize"]');
    const hideButton = hero.querySelector('[data-terminal-action="hide"]');
    const maximizeButton = hero.querySelector('[data-terminal-action="maximize"]');
    const restoreChip = hero.querySelector('.terminal-restore-chip');
    const backdrop = hero.querySelector('[data-terminal-backdrop]');
    const liveRegion = document.getElementById('terminal-status');

    if (!terminalRoot || !terminalWindow || !terminalBody || !dragHandle ||
        !minimizeButton || !hideButton || !maximizeButton || !restoreChip) {
        return;
    }

    const states = ['normal', 'minimized', 'hidden', 'maximized'];
    const drag = {
        active: false,
        pointerId: null,
        startX: 0,
        startY: 0,
        originX: 0,
        originY: 0,
        moved: false,
    };
    const cardOffset = { x: 0, y: 0 };
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    let state = 'normal';
    let clampTimer = 0;
    let resizeTimer = 0;

    const prefersReduced = () => reduceMotion.matches;
    const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

    function announce(message) {
        if (liveRegion) liveRegion.textContent = message;
    }

    function applyOffset() {
        terminalWindow.style.setProperty('--terminal-dx', `${cardOffset.x}px`);
        terminalWindow.style.setProperty('--terminal-dy', `${cardOffset.y}px`);
    }

    function clampOffset(x, y) {
        const rect = terminalWindow.getBoundingClientRect();
        if (!rect.width || !rect.height) return { x, y };

        const heroRect = hero.getBoundingClientRect();
        const nav = document.querySelector('.site-nav');
        const navBottom = nav ? nav.getBoundingClientRect().bottom : 0;
        const pad = 12;
        const safeTop = Math.max(heroRect.top, navBottom, 0) + pad;
        const safeBottom = Math.min(heroRect.bottom, window.innerHeight) - pad;
        const baseLeft = rect.left - cardOffset.x;
        const baseTop = rect.top - cardOffset.y;

        const minX = heroRect.left + pad - baseLeft;
        const maxX = heroRect.right - pad - rect.width - baseLeft;
        const minY = safeTop - baseTop;
        const maxY = safeBottom - rect.height - baseTop;

        return {
            x: maxX >= minX ? clamp(x, minX, maxX) : x,
            y: maxY >= minY ? clamp(y, minY, maxY) : y,
        };
    }

    function setOffset(x, y) {
        const next = clampOffset(x, y);
        cardOffset.x = next.x;
        cardOffset.y = next.y;
        applyOffset();
    }

    function scheduleClamp(delay = 0) {
        window.clearTimeout(clampTimer);
        clampTimer = window.setTimeout(() => {
            if (state === 'minimized') setOffset(cardOffset.x, cardOffset.y);
        }, delay);
    }

    function setExpandedAria(expanded) {
        minimizeButton.setAttribute('aria-expanded', String(expanded));
        minimizeButton.setAttribute('aria-label', expanded ? 'Minimizar terminal' : 'Restaurar terminal');
        minimizeButton.title = expanded ? 'Minimizar terminal' : 'Restaurar terminal';
    }

    function setState(next) {
        if (!states.includes(next) || next === state) return;

        const previous = state;
        state = next;
        hero.dataset.terminalState = next;
        document.body.classList.toggle('terminal-window-active', next !== 'normal');

        const bodyHidden = next === 'minimized' || next === 'hidden';

        if (bodyHidden && terminalBody.contains(document.activeElement)) {
            document.activeElement.blur();
        }
        if (next === 'hidden' && terminalWindow.contains(document.activeElement)) {
            document.activeElement.blur();
        }

        terminalBody.inert = bodyHidden;
        if (bodyHidden) {
            terminalBody.setAttribute('aria-hidden', 'true');
        } else {
            terminalBody.removeAttribute('aria-hidden');
        }

        terminalWindow.inert = next === 'hidden';
        if (next === 'hidden') {
            terminalWindow.setAttribute('aria-hidden', 'true');
        } else {
            terminalWindow.removeAttribute('aria-hidden');
        }

        restoreChip.hidden = next !== 'hidden';
        setExpandedAria(next === 'normal' || next === 'maximized');

        if (next === 'minimized') {
            applyOffset();
            scheduleClamp(prefersReduced() ? 0 : 500);
        } else {
            window.clearTimeout(clampTimer);
        }

        announce({
            normal: 'Terminal restaurada.',
            minimized: 'Terminal minimizada. Arrastra la tarjeta o pulsa Restaurar terminal.',
            hidden: 'Terminal oculta. Usa el botón Abrir terminal para mostrarla.',
            maximized: 'Terminal maximizada. Pulsa Escape para restaurar.',
        }[next]);

        if (next === 'hidden') {
            window.requestAnimationFrame(() => restoreChip.focus({ preventScroll: true }));
        } else if (next === 'normal' && previous !== 'normal') {
            window.requestAnimationFrame(() => terminalWindow.focus({ preventScroll: true }));
        }
    }

    const restore = () => setState('normal');

    hideButton.addEventListener('click', () => setState('hidden'));

    minimizeButton.addEventListener('click', () => {
        setState(state === 'minimized' ? 'normal' : 'minimized');
    });

    maximizeButton.addEventListener('click', () => {
        setState(state === 'maximized' ? 'normal' : 'maximized');
    });

    restoreChip.addEventListener('click', restore);
    backdrop?.addEventListener('click', restore);

    document.addEventListener('keydown', (event) => {
        if (event.key !== 'Escape' || state === 'normal') return;
        event.preventDefault();
        restore();
    });

    /* Arrastre de la tarjeta minimizada */
    function endDrag(event) {
        if (!drag.active) return;
        if (event && event.pointerId !== drag.pointerId) return;

        drag.active = false;
        terminalWindow.classList.remove('is-dragging');
        if (event && dragHandle.hasPointerCapture?.(event.pointerId)) {
            dragHandle.releasePointerCapture(event.pointerId);
        }
        drag.pointerId = null;

        if (!drag.moved && event) setState('normal');
        drag.moved = false;
    }

    dragHandle.addEventListener('pointerdown', (event) => {
        if (state !== 'minimized' || event.button !== 0) return;
        if (event.target.closest('button')) return;

        drag.active = true;
        drag.pointerId = event.pointerId;
        drag.startX = event.clientX;
        drag.startY = event.clientY;
        drag.originX = cardOffset.x;
        drag.originY = cardOffset.y;
        drag.moved = false;

        terminalWindow.classList.add('is-dragging');
        dragHandle.setPointerCapture?.(event.pointerId);
        event.preventDefault();
    });

    dragHandle.addEventListener('pointermove', (event) => {
        if (!drag.active || event.pointerId !== drag.pointerId) return;

        const dx = event.clientX - drag.startX;
        const dy = event.clientY - drag.startY;
        if (!drag.moved && Math.hypot(dx, dy) > 4) drag.moved = true;
        if (!drag.moved) return;

        setOffset(drag.originX + dx, drag.originY + dy);
        event.preventDefault();
    });

    dragHandle.addEventListener('pointerup', endDrag);
    dragHandle.addEventListener('pointercancel', endDrag);
    dragHandle.addEventListener('lostpointercapture', () => {
        if (drag.active) endDrag();
    });

    window.addEventListener('resize', () => {
        window.clearTimeout(resizeTimer);
        resizeTimer = window.setTimeout(() => {
            if (state === 'minimized') {
                setOffset(cardOffset.x, cardOffset.y);
            } else {
                cardOffset.x = 0;
                cardOffset.y = 0;
                applyOffset();
            }
        }, 120);
    });

    reduceMotion.addEventListener?.('change', () => {
        if (state === 'minimized') scheduleClamp(prefersReduced() ? 0 : 500);
    });

    applyOffset();
})();
