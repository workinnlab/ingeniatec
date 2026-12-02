/**
 * INGENIATEC - Script Principal
 * Semillero de Investigación - CUA
 * Funcionalidades: Terminal, scroll, animaciones, formulario
 */

// ========================================
// INICIALIZACIÓN
// ========================================
document.addEventListener('DOMContentLoaded', () => {
    initScrollEffects();
    initCounter();
    initFormHandler();
    initSmoothScroll();
    initTerminalAnimations();
});

// ========================================
// ANIMACIONES DE TERMINAL
// ========================================
function initTerminalAnimations() {
    const terminalLines = document.querySelectorAll('.animate-terminal');

    terminalLines.forEach((line, index) => {
        line.style.opacity = '0';
        line.style.transform = 'translateY(20px)';

        setTimeout(() => {
            line.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
            line.style.opacity = '1';
            line.style.transform = 'translateY(0)';
        }, index * 300);
    });
}

// ========================================
// EFECTOS DE SCROLL
// ========================================
let lastScrollY = window.scrollY;
const siteNav = document.querySelector('.site-nav');
const scrollTopBtn = document.getElementById('scrollTop');

function initScrollEffects() {
    window.addEventListener('scroll', () => {
        const currentScrollY = window.scrollY;

        // Efecto de la barra de navegación al hacer scroll
        if (siteNav) {
            siteNav.classList.toggle('scrolled', currentScrollY > 50);
        }

        // Botón scroll to top
        if (scrollTopBtn) {
            scrollTopBtn.classList.toggle('visible', currentScrollY > 500);
        }

        lastScrollY = currentScrollY;
    });

    // Scroll to top button
    scrollTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// ========================================
// ANIMACIÓN DE CONTADORES
// ========================================
function initCounter() {
    const counters = document.querySelectorAll('.count');
    if (!counters.length) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion || !('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const target = Number(counter.dataset.target);
                if (!Number.isFinite(target) || target < 0) return;
                const duration = 1500;
                let startTime;

                const updateCount = (now) => {
                    if (startTime === undefined) startTime = now;
                    const progress = Math.min((now - startTime) / duration, 1);
                    const eased = 1 - Math.pow(1 - progress, 3);
                    counter.textContent = String(Math.floor(target * eased));
                    if (progress < 1) {
                        requestAnimationFrame(updateCount);
                    } else {
                        counter.textContent = String(target);
                    }
                };

                requestAnimationFrame(updateCount);
                observer.unobserve(counter);
            }
        });
    }, { threshold: 0.25 });

    counters.forEach(counter => {
        if (Number.isFinite(Number(counter.dataset.target))) {
            counter.textContent = '0';
            observer.observe(counter);
        }
    });
}

// ========================================
// MANEJO DEL FORMULARIO DE CONTACTO (Formspree AJAX)
// ========================================
function initFormHandler() {
    // El formulario ahora es manejado por @formspree/ajax
    // Los data-fs-success y data-fs-error manejan automáticamente
    // los mensajes de éxito y error
}

/**
 * Valida formato de email
 */
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

/**
 * Muestra notificaciones toast
 */
function showNotification(message, type = 'info') {
    // Crear elemento de notificación
    const notification = document.createElement('div');
    notification.classList.add('notification', `notification-${type}`);
    notification.innerHTML = `
        <i class="bi bi-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}-fill"></i>
        <span>${message}</span>
    `;

    // Agregar estilos
    Object.assign(notification.style, {
        position: 'fixed',
        top: '100px',
        right: '20px',
        padding: '1rem 1.5rem',
        background: '#2e3237',
        color: '#f2f3f5',
        border: '1px solid #5b626c',
        borderRadius: '4px',
        boxShadow: '0 10px 30px rgba(29, 31, 34, 0.3)',
        display: 'flex',
        alignItems: 'center',
        gap: '0.75rem',
        zIndex: '9999',
        animation: 'slideInRight 0.3s ease',
        maxWidth: '400px',
        fontFamily: "'Public Sans', sans-serif",
        fontWeight: '600'
    });

    document.body.appendChild(notification);

    // Remover después de 5 segundos
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 5000);
}

// Agregar animaciones de notificación al CSS dinámicamente
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// ========================================
// SCROLL SUAVE PARA ENLACES INTERNOS
// ========================================
function initSmoothScroll() {
    const links = document.querySelectorAll('a[href^="#"]');

    links.forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');

            // Ignorar enlaces # vacíos
            if (href === '#') return;

            const target = document.querySelector(href);

            if (target) {
                e.preventDefault();

                const offsetTop = target.offsetTop - 88; // Considerar navbar fija

                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });

                // Cerrar menú móvil si está abierto
                const navbarCollapse = document.querySelector('.navbar-collapse');
                if (navbarCollapse && navbarCollapse.classList.contains('show')) {
                    const bsCollapse = new bootstrap.Collapse(navbarCollapse);
                    bsCollapse.hide();
                }

                // Actualizar estado activo en navbar
                updateActiveNavLink(href);
            }
        });
    });
}

/**
 * Actualiza el enlace activo en la navegación
 */
function updateActiveNavLink(targetHref) {
    const navLinks = document.querySelectorAll('.site-nav-link');

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === targetHref) {
            link.classList.add('active');
        }
    });
}

// ========================================
// INTERSECTION OBSERVER PARA ANIMACIONES
// ========================================
const animateOnScroll = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
        }
    });
}, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
});

// Observar elementos para animación
document.querySelectorAll('.line-card, .contact-item, .stat-item').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    animateOnScroll.observe(el);
});

// Agregar estilos para animación
const animateStyle = document.createElement('style');
animateStyle.textContent = `
    .animate-in {
        opacity: 1 !important;
        transform: translateY(0) !important;
    }
`;
document.head.appendChild(animateStyle);

// ========================================
// EFECTO PARALLAX SUAVE EN HERO
// ========================================
window.addEventListener('scroll', () => {
    const hero = document.querySelector('.hero-section');
    const scrolled = window.scrollY;

    if (hero && scrolled < window.innerHeight) {
        const particles = document.getElementById('particles');
        if (particles) {
            particles.style.transform = `translateY(${scrolled * 0.5}px)`;
        }
    }
});

// ========================================
// PRELOADER (Opcional)
// ========================================
window.addEventListener('load', () => {
    document.body.classList.add('loaded');

    // Eliminar cualquier loader si existe
    const preloader = document.querySelector('.preloader');
    if (preloader) {
        preloader.style.opacity = '0';
        setTimeout(() => preloader.remove(), 500);
    }
});

// ========================================
// CONSOLE EASTER EGG
// ========================================
console.log(`
%c🚀 INNOVATEC - Semillero de Investigación
%cCorporación Universitaria Americana - Barranquilla

%c¿Eres desarrollador? ¡Únete a nosotros!
Visita: workinnlab.americana.edu.co

`,
    'font-size: 20px; font-weight: bold; color: #ffffff;',
    'font-size: 12px; color: #6c757d;',
    'font-size: 14px; color: #c2c7cf;'
);

// ========================================
// MENÚ MÓVIL
// ========================================
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileMenuOverlay = document.getElementById('mobileMenuOverlay');
const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

if (mobileMenuBtn && mobileMenuOverlay) {
    const setMenuState = (open) => {
        mobileMenuBtn.classList.toggle('active', open);
        mobileMenuOverlay.classList.toggle('active', open);
        mobileMenuBtn.setAttribute('aria-expanded', String(open));
        document.body.style.overflow = open ? 'hidden' : '';
    };

    mobileMenuBtn.addEventListener('click', () => {
        setMenuState(!mobileMenuOverlay.classList.contains('active'));
    });

    // Cerrar menú al hacer click en un enlace
    mobileNavLinks.forEach(link => {
        link.addEventListener('click', () => setMenuState(false));
    });

    // Cerrar menú con tecla Escape
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && mobileMenuOverlay.classList.contains('active')) {
            setMenuState(false);
        }
    });
}

// ========================================
// SCROLL SPY · ENLACE ACTIVO EN LA NAVEGACIÓN
// ========================================
const navSections = document.querySelectorAll('section[id]');

if ('IntersectionObserver' in window && navSections.length) {
    const navSpy = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;

            const href = `#${entry.target.id}`;
            document.querySelectorAll('.site-nav-link').forEach(link => {
                link.classList.toggle('active', link.getAttribute('href') === href);
            });
        });
    }, {
        rootMargin: '-45% 0px -50% 0px',
        threshold: 0
    });

    navSections.forEach(section => navSpy.observe(section));
}
