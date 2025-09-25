// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    // Inicializar todas las funcionalidades
    initNavigation();
    initCarousel();
    initScrollAnimations();
    initFormValidation();
    initSmoothScrolling();
    initLoadingAnimations();
});

// Variables globales para el carrusel
let currentSlideIndex = 0;
let slideInterval;

// Navegación móvil
function initNavigation() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Toggle del menú móvil
    hamburger.addEventListener('click', function() {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Cerrar menú al hacer clic en un enlace
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // Cambiar estilo de navbar al hacer scroll
    window.addEventListener('scroll', function() {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(255, 255, 255, 0.98)';
            navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.1)';
        } else {
            navbar.style.background = 'rgba(255, 255, 255, 0.95)';
            navbar.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.1)';
        }
    });
}

// Funcionalidad del carrusel
function initCarousel() {
    const slides = document.querySelectorAll('.carousel-slide');
    const indicators = document.querySelectorAll('.indicator');
    
    if (slides.length === 0) return;
    
    // Auto-play del carrusel
    startCarousel();
    
    // Pausar carrusel al hacer hover
    const carousel = document.querySelector('.carousel');
    if (carousel) {
        carousel.addEventListener('mouseenter', pauseCarousel);
        carousel.addEventListener('mouseleave', startCarousel);
    }
}

function startCarousel() {
    slideInterval = setInterval(() => {
        changeSlide(1);
    }, 5000); // Cambiar slide cada 5 segundos
}

function pauseCarousel() {
    clearInterval(slideInterval);
}

function changeSlide(direction) {
    const slides = document.querySelectorAll('.carousel-slide');
    const indicators = document.querySelectorAll('.indicator');
    
    if (slides.length === 0) return;
    
    // Remover clase active del slide actual
    slides[currentSlideIndex].classList.remove('active');
    indicators[currentSlideIndex].classList.remove('active');
    
    // Calcular nuevo índice
    currentSlideIndex += direction;
    
    // Verificar límites
    if (currentSlideIndex >= slides.length) {
        currentSlideIndex = 0;
    } else if (currentSlideIndex < 0) {
        currentSlideIndex = slides.length - 1;
    }
    
    // Activar nuevo slide
    slides[currentSlideIndex].classList.add('active');
    indicators[currentSlideIndex].classList.add('active');
}

function currentSlide(slideNumber) {
    const slides = document.querySelectorAll('.carousel-slide');
    const indicators = document.querySelectorAll('.indicator');
    
    if (slides.length === 0) return;
    
    // Remover clase active del slide actual
    slides[currentSlideIndex].classList.remove('active');
    indicators[currentSlideIndex].classList.remove('active');
    
    // Establecer nuevo índice
    currentSlideIndex = slideNumber - 1;
    
    // Activar nuevo slide
    slides[currentSlideIndex].classList.add('active');
    indicators[currentSlideIndex].classList.add('active');
}

// Hacer las funciones globales para los onclick del HTML
window.changeSlide = changeSlide;
window.currentSlide = currentSlide;

// Animaciones al hacer scroll
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate');
            }
        });
    }, observerOptions);

    // Observar elementos que necesitan animación
    const animatedElements = document.querySelectorAll('.servicio-card, .feature-item');
    animatedElements.forEach(el => {
        observer.observe(el);
    });

    // Animación de entrada para el carrusel
    const carouselContent = document.querySelectorAll('.carousel-content');
    carouselContent.forEach((content, index) => {
        setTimeout(() => {
            content.classList.add('fade-in');
        }, 300 + (index * 200));
    });
}

// Validación del formulario
function initFormValidation() {
    const form = document.getElementById('contactoForm');
    const nombreInput = document.getElementById('nombre');
    const correoInput = document.getElementById('correo');
    const mensajeInput = document.getElementById('mensaje');

    // Validación en tiempo real
    nombreInput.addEventListener('blur', function() {
        validateNombre();
    });

    correoInput.addEventListener('blur', function() {
        validateCorreo();
    });

    mensajeInput.addEventListener('blur', function() {
        validateMensaje();
    });

    // Envío del formulario
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const isNombreValid = validateNombre();
        const isCorreoValid = validateCorreo();
        const isMensajeValid = validateMensaje();

        if (isNombreValid && isCorreoValid && isMensajeValid) {
            // Simular envío exitoso
            showSuccessMessage();
            form.reset();
            clearAllErrors();
        }
    });

    function validateNombre() {
        const nombre = nombreInput.value.trim();
        const errorElement = document.getElementById('nombreError');
        
        if (nombre.length < 2) {
            showError(nombreInput, errorElement, 'El nombre debe tener al menos 2 caracteres');
            return false;
        } else if (!/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/.test(nombre)) {
            showError(nombreInput, errorElement, 'El nombre solo puede contener letras y espacios');
            return false;
        } else {
            clearError(nombreInput, errorElement);
            return true;
        }
    }

    function validateCorreo() {
        const correo = correoInput.value.trim();
        const errorElement = document.getElementById('correoError');
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        
        if (!correo) {
            showError(correoInput, errorElement, 'El correo es obligatorio');
            return false;
        } else if (!emailRegex.test(correo)) {
            showError(correoInput, errorElement, 'Por favor ingresa un correo válido');
            return false;
        } else {
            clearError(correoInput, errorElement);
            return true;
        }
    }

    function validateMensaje() {
        const mensaje = mensajeInput.value.trim();
        const errorElement = document.getElementById('mensajeError');
        
        if (mensaje.length < 10) {
            showError(mensajeInput, errorElement, 'El mensaje debe tener al menos 10 caracteres');
            return false;
        } else if (mensaje.length > 500) {
            showError(mensajeInput, errorElement, 'El mensaje no puede exceder 500 caracteres');
            return false;
        } else {
            clearError(mensajeInput, errorElement);
            return true;
        }
    }

    function showError(input, errorElement, message) {
        input.style.borderColor = '#e74c3c';
        errorElement.textContent = message;
        errorElement.style.display = 'block';
    }

    function clearError(input, errorElement) {
        input.style.borderColor = 'transparent';
        errorElement.textContent = '';
        errorElement.style.display = 'none';
    }

    function clearAllErrors() {
        const errorElements = document.querySelectorAll('.error-message');
        const inputs = document.querySelectorAll('.form-group input, .form-group textarea');
        
        errorElements.forEach(el => {
            el.textContent = '';
            el.style.display = 'none';
        });
        
        inputs.forEach(input => {
            input.style.borderColor = 'transparent';
        });
    }

    function showSuccessMessage() {
        // Crear mensaje de éxito
        const successMessage = document.createElement('div');
        successMessage.className = 'success-message';
        successMessage.innerHTML = `
            <div style="
                background: #14F7E1;
                color: #020303;
                padding: 20px;
                border-radius: 10px;
                text-align: center;
                margin-top: 20px;
                font-weight: 600;
                box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
            ">
                <i class="fas fa-check-circle" style="margin-right: 10px;"></i>
                ¡Mensaje enviado exitosamente! Te contactaremos pronto.
            </div>
        `;
        
        form.appendChild(successMessage);
        
        // Remover mensaje después de 5 segundos
        setTimeout(() => {
            successMessage.remove();
        }, 5000);
    }
}

// Scroll suave para enlaces de navegación
function initSmoothScrolling() {
    const navLinks = document.querySelectorAll('.nav-link[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 70; // Ajustar por navbar fijo
                
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Animaciones de carga
function initLoadingAnimations() {
    // Agregar clase de carga a elementos
    const elementsToAnimate = document.querySelectorAll('.servicio-card, .timeline-item');
    
    elementsToAnimate.forEach((el, index) => {
        el.style.animationDelay = `${index * 0.1}s`;
    });
}

// Efectos adicionales
document.addEventListener('scroll', function() {
    // Parallax suave para el carrusel
    const scrolled = window.pageYOffset;
    const carousel = document.querySelector('.carousel-section');
    const rate = scrolled * -0.3;
    
    if (carousel) {
        carousel.style.transform = `translateY(${rate}px)`;
    }
});

// Efecto de hover mejorado para las tarjetas de servicios
document.addEventListener('DOMContentLoaded', function() {
    const serviceCards = document.querySelectorAll('.servicio-card');
    
    serviceCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });

    // Efecto de hover para los feature items
    const featureItems = document.querySelectorAll('.feature-item');
    
    featureItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.transform = 'translateX(10px)';
        });
        
        item.addEventListener('mouseleave', function() {
            this.style.transform = 'translateX(0)';
        });
    });
});

// Contador animado para estadísticas (opcional)
function animateCounter(element, target, duration = 2000) {
    let start = 0;
    const increment = target / (duration / 16);
    
    function updateCounter() {
        start += increment;
        if (start < target) {
            element.textContent = Math.floor(start);
            requestAnimationFrame(updateCounter);
        } else {
            element.textContent = target;
        }
    }
    
    updateCounter();
}

// Lazy loading para imágenes
function initLazyLoading() {
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
}

// Inicializar lazy loading si hay imágenes con data-src
document.addEventListener('DOMContentLoaded', initLazyLoading);

// Prevenir envío de formulario con Enter en campos de texto
document.addEventListener('keydown', function(e) {
    if (e.key === 'Enter' && e.target.tagName !== 'TEXTAREA') {
        e.preventDefault();
    }
});

// Mejorar accesibilidad
document.addEventListener('DOMContentLoaded', function() {
    // Agregar atributos ARIA a elementos interactivos
    const buttons = document.querySelectorAll('button, .cta-button, .social-link');
    buttons.forEach(button => {
        if (!button.getAttribute('aria-label')) {
            button.setAttribute('aria-label', button.textContent || 'Botón');
        }
    });
    
    // Mejorar navegación por teclado
    const focusableElements = document.querySelectorAll('a, button, input, textarea, select');
    focusableElements.forEach(element => {
        element.addEventListener('focus', function() {
            this.style.outline = '2px solid #14F7E1';
            this.style.outlineOffset = '2px';
        });
        
        element.addEventListener('blur', function() {
            this.style.outline = 'none';
        });
    });
});
