// ============================================
// FLORSYS - JavaScript para Interactividad
// Sistema de Trazabilidad QR
// ============================================

// ============ VARIABLES GLOBALES ============
const header = document.getElementById('header');
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');
const API_URL = 'https://subapprobative-sandee-sanctionable.ngrok-free.dev'; // Cambiado a Ngrok

// ============ NAVEGACIÓN Y HEADER ============

// Sticky header con efecto al hacer scroll
window.addEventListener('scroll', function () {
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// Menú hamburguesa para móviles
if (hamburger) {
    hamburger.addEventListener('click', function () {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
        document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
    });
}

// Cerrar menú al hacer clic en un enlace
navLinks.forEach(link => {
    link.addEventListener('click', function () {
        if (navMenu.classList.contains('active')) {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
            document.body.style.overflow = '';
        }
    });
});

// Navegación activa según sección visible
window.addEventListener('scroll', function () {
    let current = '';
    const sections = document.querySelectorAll('section[id]');

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;

        if (window.scrollY >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// Smooth scroll para navegación
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');

        // Solo aplica smooth scroll si es un hash válido
        if (href !== '#' && href.length > 1) {
            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                const headerHeight = header.offsetHeight;
                const targetPosition = target.offsetTop - headerHeight;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        }
    });
});

// ============ ANIMACIONES AL SCROLL ============

// Intersection Observer para animaciones
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function (entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// Observar todos los elementos con animación
const animatedElements = document.querySelectorAll('.animate-on-scroll');
animatedElements.forEach(el => observer.observe(el));

// ============ FORMULARIO DE CONTACTO ============

const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
        e.preventDefault();

        // Obtener valores del formulario
        const formData = {
            name: document.getElementById('name').value,
            email: document.getElementById('email').value,
            company: document.getElementById('company').value,
            phone: document.getElementById('phone').value,
            message: document.getElementById('message').value
        };

        // Validación básica
        if (!formData.name || !formData.email || !formData.message) {
            showNotification('Por favor completa todos los campos requeridos', 'error');
            return;
        }

        // Validar email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(formData.email)) {
            showNotification('Por favor ingresa un email válido', 'error');
            return;
        }

        // Enviar datos al servidor
        fetch(`${API_URL}/contactos`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'ngrok-skip-browser-warning': 'true'
            },
            body: JSON.stringify(formData)
        })
        .then(response => response.json())
        .then(data => {
            if (data.status === 'success') {
                showNotification('¡Mensaje enviado! Te contactaremos pronto.', 'success');
                contactForm.reset();
            } else {
                showNotification('Error: ' + (data.message || 'No se pudo enviar'), 'error');
            }
        })
        .catch(error => {
            console.error('Error:', error);
            showNotification('Error de conexión con el servidor', 'error');
        });
    });
}

// ============ SISTEMA DE NOTIFICACIONES ============

function showNotification(message, type = 'info') {
    // Crear elemento de notificación
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;

    // Estilos de notificación
    Object.assign(notification.style, {
        position: 'fixed',
        top: '100px',
        right: '20px',
        padding: '1rem 1.5rem',
        borderRadius: '8px',
        background: type === 'success' ? 'var(--color-stem-green)' : 'var(--color-rose-red)',
        color: 'white',
        fontWeight: '600',
        boxShadow: '0 4px 12px rgba(0,0,0,0.2)',
        zIndex: '10000',
        animation: 'slideInRight 0.3s ease',
        maxWidth: '300px'
    });

    // Añadir al DOM
    document.body.appendChild(notification);

    // Remover después de 4 segundos
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 4000);
}

// Añadir animaciones de notificación al CSS dinámicamente
const styleSheet = document.createElement('style');
styleSheet.textContent = `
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
document.head.appendChild(styleSheet);

// ============ CARGAR IMÁGENES ============

// Función para cargar imágenes generadas
function loadImages() {
    // ESTA ES LA LISTA DONDE PUEDES CAMBIAR EL NOMBRE DE TUS FOTOS DE LAS ROSAS
    const imageMap = {
        'heroImage': 'images/hero_roses_ecuador_1769469249467.png',
        'aboutImage': 'images/export.jpeg',
        'productRed': 'images/rosa_roja.jpeg',
        'productPink': 'images/rosa_rosa.jpeg',
        'productWhite': 'images/rosa_blanca.jpeg',
        'productYellow': 'images/rosa_amarillas.jpeg',
        'productLila': 'images/rosa_morada.jpeg' // Aquí pondrás la ruta de la foto de la Rosa Lila
    };

    // Cargar cada imagen
    Object.keys(imageMap).forEach(id => {
        const element = document.getElementById(id);
        if (element) {
            element.src = imageMap[id];
            element.onerror = function () {
                console.log(`No se pudo cargar la imagen: ${id}`);
            };
        }
    });
}

// Cargar imágenes cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', loadImages);

// ============ EFECTOS HOVER EN CARDS ============

// Añadir efecto parallax suave a las imágenes de productos
const productCards = document.querySelectorAll('.product-card');

productCards.forEach(card => {
    card.addEventListener('mousemove', function (e) {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = (y - centerY) / 20;
        const rotateY = (centerX - x) / 20;

        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-12px)`;
    });

    card.addEventListener('mouseleave', function () {
        card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
    });
});

// ============ CONTADOR ANIMADO PARA ESTADÍSTICAS ============

function animateCounter(element, target, duration = 2000) {
    const start = 0;
    const increment = target / (duration / 16); // 60 FPS
    let current = start;

    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target + '+';
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current) + '+';
        }
    }, 16);
}

// Animar contadores cuando sean visibles
const statNumbers = document.querySelectorAll('.stat-number');
let statsAnimated = false;

const statsObserver = new IntersectionObserver(function (entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting && !statsAnimated) {
            statsAnimated = true;
            statNumbers.forEach((stat, index) => {
                const text = stat.textContent;
                const number = parseInt(text.replace(/\D/g, ''));

                setTimeout(() => {
                    if (!isNaN(number)) {
                        animateCounter(stat, number, 2000);
                    }
                }, index * 200);
            });
        }
    });
}, { threshold: 0.5 });

if (statNumbers.length > 0) {
    statsObserver.observe(statNumbers[0].parentElement.parentElement);
}

// ============ GENERADOR DE QR DE PRUEBA ============

// Función para generar URLs de trazabilidad de ejemplo
function generateQRURL(loteCode) {
    const baseURL = window.location.origin + window.location.pathname.replace('index.html', '');
    return `${baseURL}traceability.html?lote=${loteCode}`;
}

// Ejemplos de códigos de lote para pruebas
const lotesCodes = ['LOTE-2026-001', 'LOTE-2026-002', 'LOTE-2026-003'];

// Log para desarrollo: URLs de QR de prueba
console.log('%c🌹 FLORSYS - URLs de Trazabilidad QR:', 'color: #DC143C; font-weight: bold; font-size: 14px;');
lotesCodes.forEach(code => {
    console.log(`%c${code}:%c ${generateQRURL(code)}`, 'color: #2E7D32; font-weight: bold;', 'color: #666;');
});

// ============ UTILIDADES ============

// Detectar si es móvil
function isMobile() {
    return window.innerWidth <= 768;
}

// Ajustar comportamiento según dispositivo
window.addEventListener('resize', function () {
    if (!isMobile() && navMenu.classList.contains('active')) {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
        document.body.style.overflow = '';
    }
});

// ============ LAZY LOADING PARA IMÁGENES ============

// Implementar lazy loading nativo para mejor performance
if ('loading' in HTMLImageElement.prototype) {
    const images = document.querySelectorAll('img[loading="lazy"]');
    images.forEach(img => {
        img.src = img.dataset.src || img.src;
    });
} else {
    // Fallback para navegadores que no soportan lazy loading
    const script = document.createElement('script');
    script.src = 'https://cdnjs.cloudflare.com/ajax/libs/lazysizes/5.3.2/lazysizes.min.js';
    document.body.appendChild(script);
}

// ============ PERFORMANCE MONITORING ============

// Log de tiempo de carga para optimización
window.addEventListener('load', function () {
    const loadTime = window.performance.timing.domContentLoadedEventEnd -
        window.performance.timing.navigationStart;
    console.log(`%c⚡ Página cargada en ${loadTime}ms`, 'color: #FFD700; font-weight: bold;');
});

// ============ ACCESIBILIDAD ============

// Asegurar que el foco sea visible al navegar con teclado
document.addEventListener('keydown', function (e) {
    if (e.key === 'Tab') {
        document.body.classList.add('keyboard-navigation');
    }
});

document.addEventListener('mousedown', function () {
    document.body.classList.remove('keyboard-navigation');
});

// Añadir estilos para navegación con teclado
const a11yStyles = document.createElement('style');
a11yStyles.textContent = `
    body.keyboard-navigation *:focus {
        outline: 3px solid var(--color-rose-pink);
        outline-offset: 2px;
    }
    
    body:not(.keyboard-navigation) *:focus {
        outline: none;
    }
`;
document.head.appendChild(a11yStyles);

// ============ INICIALIZACIÓN ============

console.log('%c🌹 FLORSYS Website Loaded Successfully', 'color: #DC143C; font-weight: bold; font-size: 16px;');
console.log('%cSistema de Trazabilidad QR - Proyecto de Titulación', 'color: #2E7D32; font-style: italic;');

// Inicializar Swiper de Calidad
document.addEventListener('DOMContentLoaded', () => {
    if (typeof Swiper !== 'undefined') {
        const qualitySwiper = new Swiper('.quality-slider', {
            slidesPerView: 1,
            spaceBetween: 20,
            autoplay: {
                delay: 3500,
                disableOnInteraction: false,
            },
            loop: true,
            pagination: {
                el: '.swiper-pagination',
                clickable: true,
            },
            breakpoints: {
                640: {
                    slidesPerView: 2,
                    spaceBetween: 20,
                },
                968: {
                    slidesPerView: 3,
                    spaceBetween: 30,
                }
            }
        });
    }
});

// ============ MODAL CERTIFICACIONES ============
function openCertModal() {
    const modal = document.getElementById('certModal');
    if (modal) {
        modal.style.display = 'flex';
        // Force reflow for transition
        void modal.offsetWidth;
        modal.classList.add('show');
        document.body.style.overflow = 'hidden';
    }
}

function closeCertModal() {
    const modal = document.getElementById('certModal');
    if (modal) {
        modal.classList.remove('show');
        setTimeout(() => {
            modal.style.display = 'none';
            document.body.style.overflow = '';
        }, 300);
    }
}

// Close when clicking outside of modal content
window.addEventListener('click', function (event) {
    const modal = document.getElementById('certModal');
    if (event.target == modal) {
        closeCertModal();
    }
});

// Close with escape key
document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') {
        const modal = document.getElementById('certModal');
        if (modal && modal.classList.contains('show')) {
            closeCertModal();
        }
    }
});
