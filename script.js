// ===== Internationalization Setup =====
i18next.init({
    lng: 'en', // default language
    fallbackLng: 'en',
    resources: {
        en: {
            translation: {
                "nav": {
                    "home": "Home",
                    "about": "About",
                    "services": "Services",
                    "skills": "Skills",
                    "portfolio": "Portfolio",
                    "contact": "Contact"
                },
                "hero": {
                    "title1": "Building Digital",
                    "title2": "Excellence",
                    "description": "Full-Stack developer specializing in creating high-quality landing pages with beautiful, informative, detailed designs and catchy animations to production-ready code.",
                    "btn1": "Get Started",
                    "btn2": "View Work",
                    "stat1": "Projects Completed",
                    "stat2": "Programming Languages",
                    "stat3": "Industries Served"
                },
                "about": {
                    "tag": "About Me",
                    "title1": "Transforming Ideas Into",
                    "title2": "Digital Reality",
                    "description": "With expertise across multiple programming languages and industries, I deliver tailored solutions that exceed expectations.",
                    "card1": {
                        "title": "Precision & Quality",
                        "desc": "Every project is crafted with attention to detail, ensuring pixel-perfect implementations from Figma designs."
                    },
                    "card2": {
                        "title": "Fast Delivery",
                        "desc": "Efficient development process without compromising quality, delivering projects on time and within budget."
                    },
                    "card3": {
                        "title": "Full-Stack Expertise",
                        "desc": "Comprehensive knowledge of frontend and backend technologies to build complete, scalable solutions."
                    }
                },
                "services": {
                    "tag": "Services",
                    "title1": "What I",
                    "title2": "Offer",
                    "description": "Comprehensive web development services tailored to your business needs",
                    "card": {
                        "title": "Landing Pages",
                        "desc": "High-converting landing pages with beautiful, informative, detailed designs and catchy animations designed to capture attention and drive action. Optimized for performance and user experience."
                    },
                    "feature1": "Responsive Design",
                    "feature2": "SEO Optimized",
                    "feature3": "Fast Loading",
                    "feature4": "Conversion Focused"
                },
                "skills": {
                    "tag": "Technical Skills",
                    "title1": "Technologies I",
                    "title2": "Master",
                    "description": "Proficient in modern programming languages and frameworks",
                    "react": {
                        "title": "React",
                        "desc": "Building dynamic, component-based user interfaces with React and Next.js"
                    },
                    "vue": {
                        "title": "Vue.js",
                        "desc": "Creating progressive web applications with Vue and Nuxt.js frameworks"
                    },
                    "python": {
                        "title": "Python",
                        "desc": "Creating data-driven applications with Django and Flask frameworks"
                    }
                },
                "industries": {
                    "tag": "Experience",
                    "title1": "Industries I've",
                    "title2": "Worked With",
                    "description": "Diverse experience across multiple sectors and domains",
                    "legal": {
                        "title": "Legal",
                        "desc": "Law firm websites, case management systems, and client portals with secure document handling."
                    },
                    "medical": {
                        "title": "Medical",
                        "desc": "Healthcare platforms, appointment booking systems, and patient management solutions."
                    },
                    "artistry": {
                        "title": "Artistry",
                        "desc": "Portfolio websites for artists, galleries, and creative professionals showcasing their work."
                    },
                    "literature": {
                        "title": "Literature",
                        "desc": "Author websites, publishing platforms, and online bookstores with rich content features."
                    },
                    "business": {
                        "title": "Business",
                        "desc": "Corporate websites, CRM systems, and business automation solutions."
                    },
                    "retail": {
                        "title": "Retail",
                        "desc": "E-commerce platforms, inventory systems, and point-of-sale integrations."
                    }
                },
                "portfolio": {
                    "tag": "Portfolio",
                    "title1": "Featured",
                    "title2": "Projects",
                    "description": "A selection of recent work showcasing my capabilities",
                    "project1": {
                        "title": "Legal Firm Website",
                        "tech": "React • Node.js • MongoDB"
                    },
                    "project2": {
                        "title": "Artist Portfolio",
                        "tech": "Next.js • Python • PostgreSQL"
                    },
                    "project3": {
                        "title": "Tech Staff Platform",
                        "tech": "Figma • Design • Prototyping"
                    },
                    "project4": {
                        "title": "Transportes Web App",
                        "tech": "Firebase • React • Web App"
                    },
                    "project5": {
                        "title": "Jasmine Pedraza Portfolio",
                        "tech": "Canva • Design • Portfolio"
                    },
                    "view": "View Project →"
                },
                "contact": {
                    "tag": "Get In Touch",
                    "title1": "Let's Build Something",
                    "title2": "Amazing",
                    "description": "Ready to bring your project to life? Let's discuss how I can help you achieve your goals.",
                    "email": {
                        "title": "Email",
                        "value": "contact@developer.com"
                    },
                    "linkedin": {
                        "title": "LinkedIn",
                        "value": "linkedin.com/in/developer"
                    },
                    "github": {
                        "title": "GitHub",
                        "value": "github.com/developer"
                    },
                    "form": {
                        "name": {
                            "label": "Your Name"
                        },
                        "email": {
                            "label": "Your Email"
                        },
                        "title": {
                            "label": "Title"
                        },
                        "message": {
                            "label": "Message"
                        },
                        "submit": "Send Message"
                    }
                },
                "footer": {
                    "description": "Building digital excellence through code and creativity.",
                    "quicklinks": {
                        "title": "Quick Links",
                        "home": "Home",
                        "services": "Services",
                        "portfolio": "Portfolio",
                        "contact": "Contact"
                    },
                    "services": {
                        "title": "Services",
                        "landing": "Landing Pages",
                        "websites": "Full Websites",
                        "ecommerce": "E-Commerce",
                        "custom": "Custom Development"
                    },
                    "connect": {
                        "title": "Connect",
                        "linkedin": "LinkedIn",
                        "github": "GitHub",
                        "twitter": "Twitter",
                        "dribbble": "Dribbble"
                    },
                    "copyright": "© 2026 DevPortfolio. All rights reserved."
                }
            }
        },
        es: {
            translation: {
                "nav": {
                    "home": "Inicio",
                    "about": "Acerca de",
                    "services": "Servicios",
                    "skills": "Habilidades",
                    "portfolio": "Portafolio",
                    "contact": "Contacto"
                },
                "hero": {
                    "title1": "Construyendo",
                    "title2": "Excelencia Digital",
                    "description": "Desarrollador Full-Stack especializado en crear páginas de destino de alta calidad con diseños hermosos, informativos y detallados, y animaciones atractivas para código listo para producción.",
                    "btn1": "Comenzar",
                    "btn2": "Ver Trabajo",
                    "stat1": "Proyectos Completados",
                    "stat2": "Lenguajes de Programación",
                    "stat3": "Industrias Atendidas"
                },
                "about": {
                    "tag": "Acerca de Mí",
                    "title1": "Transformando Ideas en",
                    "title2": "Realidad Digital",
                    "description": "Con experiencia en múltiples lenguajes de programación e industrias, entrego soluciones personalizadas que superan las expectativas.",
                    "card1": {
                        "title": "Precisión y Calidad",
                        "desc": "Cada proyecto se elabora con atención al detalle, asegurando implementaciones perfectas de píxeles desde diseños de Figma."
                    },
                    "card2": {
                        "title": "Entrega Rápida",
                        "desc": "Proceso de desarrollo eficiente sin comprometer la calidad, entregando proyectos a tiempo y dentro del presupuesto."
                    },
                    "card3": {
                        "title": "Experiencia Full-Stack",
                        "desc": "Conocimiento integral de tecnologías frontend y backend para construir soluciones completas y escalables."
                    }
                },
                "services": {
                    "tag": "Servicios",
                    "title1": "Lo Que",
                    "title2": "Ofrezco",
                    "description": "Servicios integrales de desarrollo web adaptados a las necesidades de su negocio",
                    "card": {
                        "title": "Páginas de Destino",
                        "desc": "Páginas de destino de alta conversión con diseños hermosos, informativos y detallados, y animaciones atractivas diseñadas para captar atención y generar acción. Optimizadas para rendimiento y experiencia de usuario."
                    },
                    "feature1": "Diseño Responsivo",
                    "feature2": "Optimizado para SEO",
                    "feature3": "Carga Rápida",
                    "feature4": "Enfocado en Conversión"
                },
                "skills": {
                    "tag": "Habilidades Técnicas",
                    "title1": "Tecnologías Que",
                    "title2": "Domino",
                    "description": "Proficiente en lenguajes de programación y frameworks modernos",
                    "react": {
                        "title": "React",
                        "desc": "Construyendo interfaces de usuario dinámicas y basadas en componentes con React y Next.js"
                    },
                    "vue": {
                        "title": "Vue.js",
                        "desc": "Creando aplicaciones web progresivas con frameworks Vue y Nuxt.js"
                    },
                    "python": {
                        "title": "Python",
                        "desc": "Creando aplicaciones impulsadas por datos con frameworks Django y Flask"
                    }
                },
                "industries": {
                    "tag": "Experiencia",
                    "title1": "Industrias en las Que He",
                    "title2": "Trabajado",
                    "description": "Experiencia diversa en múltiples sectores y dominios",
                    "legal": {
                        "title": "Legal",
                        "desc": "Sitios web de firmas legales, sistemas de gestión de casos y portales de clientes con manejo seguro de documentos."
                    },
                    "medical": {
                        "title": "Médico",
                        "desc": "Plataformas de atención médica, sistemas de reserva de citas y soluciones de gestión de pacientes."
                    },
                    "artistry": {
                        "title": "Artesanía",
                        "desc": "Sitios web de portafolio para artistas, galerías y profesionales creativos que muestran su trabajo."
                    },
                    "literature": {
                        "title": "Literatura",
                        "desc": "Sitios web de autores, plataformas de publicación y librerías en línea con funciones ricas de contenido."
                    },
                    "business": {
                        "title": "Negocios",
                        "desc": "Sitios web corporativos, sistemas CRM y soluciones de automatización empresarial."
                    },
                    "retail": {
                        "title": "Retail",
                        "desc": "Plataformas de comercio electrónico, sistemas de inventario e integraciones de punto de venta."
                    }
                },
                "portfolio": {
                    "tag": "Portafolio",
                    "title1": "Proyectos",
                    "title2": "Destacados",
                    "description": "Una selección de trabajos recientes que muestran mis capacidades",
                    "project1": {
                        "title": "Sitio Web de Firma Legal",
                        "tech": "React • Node.js • MongoDB"
                    },
                    "project2": {
                        "title": "Portafolio de Artista",
                        "tech": "Next.js • Python • PostgreSQL"
                    },
                    "project3": {
                        "title": "Plataforma Tech Staff",
                        "tech": "Figma • Diseño • Prototipado"
                    },
                    "project4": {
                        "title": "Aplicación Web Transportes",
                        "tech": "Firebase • React • Aplicación Web"
                    },
                    "project5": {
                        "title": "Portafolio Jasmine Pedraza",
                        "tech": "Canva • Diseño • Portafolio"
                    },
                    "view": "Ver Proyecto →"
                },
                "contact": {
                    "tag": "Ponte en Contacto",
                    "title1": "Construyamos Algo",
                    "title2": "Increíble",
                    "description": "¿Listo para dar vida a tu proyecto? Hablemos de cómo puedo ayudarte a lograr tus objetivos.",
                    "email": {
                        "title": "Correo Electrónico",
                        "value": "contact@developer.com"
                    },
                    "linkedin": {
                        "title": "LinkedIn",
                        "value": "linkedin.com/in/developer"
                    },
                    "github": {
                        "title": "GitHub",
                        "value": "github.com/developer"
                    },
                    "form": {
                        "name": {
                            "label": "Tu Nombre"
                        },
                        "email": {
                            "label": "Tu Correo Electrónico"
                        },
                        "title": {
                            "label": "Título"
                        },
                        "message": {
                            "label": "Mensaje"
                        },
                        "submit": "Enviar Mensaje"
                    }
                },
                "footer": {
                    "description": "Construyendo excelencia digital a través del código y la creatividad.",
                    "quicklinks": {
                        "title": "Enlaces Rápidos",
                        "home": "Inicio",
                        "services": "Servicios",
                        "portfolio": "Portafolio",
                        "contact": "Contacto"
                    },
                    "services": {
                        "title": "Servicios",
                        "landing": "Páginas de Destino",
                        "websites": "Sitios Web Completos",
                        "ecommerce": "Comercio Electrónico",
                        "custom": "Desarrollo Personalizado"
                    },
                    "connect": {
                        "title": "Conectar",
                        "linkedin": "LinkedIn",
                        "github": "GitHub",
                        "twitter": "Twitter",
                        "dribbble": "Dribbble"
                    },
                    "copyright": "© 2026 DevPortfolio. Todos los derechos reservados."
                }
            }
        }
    }
}, function(err, t) {
    // Initialize the page with the default language
    updateContent();
});

// ===== Language Toggle Functionality =====
const langToggle = document.getElementById('langToggle');
const langToggleEs = document.getElementById('langToggleEs');

langToggle.addEventListener('click', function() {
    i18next.changeLanguage('en', function(err, t) {
        updateContent();
        updateActiveLanguageButton('en');
    });
});

langToggleEs.addEventListener('click', function() {
    i18next.changeLanguage('es', function(err, t) {
        updateContent();
        updateActiveLanguageButton('es');
    });
});

// ===== Update Content Function =====
function updateContent() {
    // Update all elements with data-i18n attributes
    const elements = document.querySelectorAll('[data-i18n]');
    elements.forEach(element => {
        const key = element.getAttribute('data-i18n');
        const translation = i18next.t(key);
        if (translation) {
            element.textContent = translation;
        }
    });
}

// ===== Update Active Language Button =====
function updateActiveLanguageButton(lang) {
    const buttons = document.querySelectorAll('.lang-btn');
    buttons.forEach(button => {
        button.classList.remove('active');
        if (button.getAttribute('data-lang') === lang) {
            button.classList.add('active');
        }
    });
}

// ===== Initialize Active Language Button =====
updateActiveLanguageButton('en');

// ===== Navigation Scroll Effect =====
const navbar = document.getElementById('navbar');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
    
    // Update active nav link based on scroll position
    updateActiveNavLink();
});

// ===== Mobile Menu Toggle =====
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');

hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    hamburger.classList.toggle('active');
});

// Close mobile menu when clicking on a link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    });
});

// ===== Smooth Scrolling for Navigation Links =====
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            const offsetTop = targetSection.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// ===== Update Active Navigation Link =====
function updateActiveNavLink() {
    const sections = document.querySelectorAll('section');
    const scrollPosition = window.scrollY + 100;
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');
        
        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
}

// ===== Scroll Animation Observer =====
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
        }
    });
}, observerOptions);

// Observe all cards and sections for scroll animations
const animateElements = document.querySelectorAll(
    '.about-card, .service-card, .skill-card, .industry-card, .portfolio-item, .contact-wrapper'
);

animateElements.forEach(element => {
    element.classList.add('scroll-animate');
    observer.observe(element);
});

// ===== Contact Form Handling =====
const contactForm = document.getElementById('contactForm');

if (!contactForm) {
    console.error('Contact form not found');
}

contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    // Get form elements
    const nameElement = document.getElementById('name');
    const emailElement = document.getElementById('email');
    const titleElement = document.getElementById('title');
    const messageElement = document.getElementById('message');

    // Check if all form elements exist
    if (!nameElement || !emailElement || !titleElement || !messageElement) {
        showNotification('Form elements not found. Please refresh the page and try again.', 'error');
        return;
    }

    // Get and sanitize form values
    const name = nameElement ? sanitizeInput(nameElement.value || '') : '';
    const email = emailElement ? sanitizeInput(emailElement.value || '') : '';
    const title = titleElement ? sanitizeInput(titleElement.value || '') : '';
    const message = messageElement ? sanitizeInput(messageElement.value || '') : '';

    // Comprehensive validation
    const validationErrors = validateForm(name, email, title, message);
    if (validationErrors.length > 0) {
        showNotification(validationErrors[0], 'error');
        return;
    }

    // Rate limiting check (simple client-side)
    const lastSubmission = localStorage.getItem('lastFormSubmission');
    const now = Date.now();
    if (lastSubmission && (now - parseInt(lastSubmission)) < 30000) { // 30 seconds
        showNotification('Please wait 30 seconds before submitting another message.', 'error');
        return;
    }

    // Show loading state
    const submitBtn = contactForm.querySelector('button[type="submit"]');
    if (!submitBtn) {
        showNotification('Submit button not found. Please refresh the page and try again.', 'error');
        return;
    }
    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'Sending...';
    submitBtn.disabled = true;

    try {
        // EmailJS credentials
        const PUBLIC_KEY = 'w6F7dHzqhF0sFD5_9';
        const SERVICE_ID = 'service_vpu24h9';
        const TEMPLATE_ID = 'template_6utfqqa';
        const AUTO_REPLY_TEMPLATE_ID = 'template_o667amh';

        // Initialize EmailJS with your public key
        emailjs.init('w6F7dHzqhF0sFD5_9');

        // Prepare email data for EmailJS
        const templateParams = {
            name: name,
            email: email,
            title: title,
            message: message
        };
        console.log(templateParams);

        // Send email using EmailJS
        const result = await emailjs.send('service_vpu24h9', 'template_6utfqqa', templateParams, 'w6F7dHzqhF0sFD5_9');

        console.log('Email sent successfully:', result);

        // Store submission timestamp for rate limiting
        localStorage.setItem('lastFormSubmission', now.toString());

        // Success - navigate to thank-you page
        window.location.href = 'thank-you.html';

    } catch (error) {
        console.error('Form submission error:', error);
        console.error('Error details:', JSON.stringify(error, null, 2));

        // Handle EmailJS specific errors
        if (error && error.status === 400) {
            showNotification('EmailJS Error: Invalid request. Please check your EmailJS configuration (Service ID, Template ID, or Public Key may be incorrect).', 'error');
        } else if (error && error.status === 401) {
            showNotification('EmailJS Error: Unauthorized. Please check your Public Key.', 'error');
        } else if (error && error.status === 403) {
            showNotification('EmailJS Error: Forbidden. Please check your Service ID and Template ID.', 'error');
        } else if (error && error.status === 429) {
            showNotification('EmailJS Error: Too many requests. Please wait a moment and try again.', 'error');
        } else if (error && typeof error === 'object' && error.message) {
            showNotification(`Error: ${error.message}`, 'error');
        } else if (error && typeof error === 'string') {
            showNotification(`Error: ${error}`, 'error');
        } else {
            showNotification('Failed to send message. Please check the console for details.', 'error');
        }
    } finally {
        // Reset button state
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
    }
});

// ===== Show Success Message =====
function showSuccessMessage() {
    const contactFormWrapper = document.querySelector('.contact-form-wrapper');

    // Create success message HTML
    const successHTML = `
        <div class="success-message">
            <div class="success-icon">✓</div>
            <h3>Message Sent Successfully!</h3>
            <p>Thank you for reaching out. I'll get back to you as soon as possible.</p>
        </div>
    `;

    // Replace form with success message
    contactFormWrapper.innerHTML = successHTML;
}

// ===== Input Sanitization =====
function sanitizeInput(input) {
    if (typeof input !== 'string') return '';
    return input.trim().replace(/[<>]/g, '').substring(0, 1000); // Remove potential HTML tags and limit length
}

// ===== Email Validation =====
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email) && email.length <= 254; // RFC 5321 limit
}

// ===== Form Validation =====
function validateForm(name, email, title, message) {
    const errors = [];

    // Name validation
    if (!name || name.length < 2 || name.length > 100) {
        errors.push('Name must be between 2 and 100 characters');
    }

    // Email validation
    if (!email || !isValidEmail(email)) {
        errors.push('Please enter a valid email address');
    }

    // Title validation
    if (!title || title.length < 5 || title.length > 200) {
        errors.push('Title must be between 5 and 200 characters');
    }

    // Message validation
    if (!message || message.length < 10 || message.length > 5000) {
        errors.push('Message must be between 10 and 5000 characters');
    }

    return errors;
}

// ===== Notification System =====
function showNotification(message, type = 'success') {
    // Remove existing notification if any
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? '#10b981' : '#ef4444'};
        color: white;
        padding: 16px 24px;
        border-radius: 8px;
        box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
        z-index: 10000;
        animation: slideIn 0.3s ease-out;
        max-width: 400px;
        font-weight: 500;
    `;
    
    // Add animation keyframes
    if (!document.querySelector('#notification-styles')) {
        const style = document.createElement('style');
        style.id = 'notification-styles';
        style.textContent = `
            @keyframes slideIn {
                from {
                    transform: translateX(400px);
                    opacity: 0;
                }
                to {
                    transform: translateX(0);
                    opacity: 1;
                }
            }
            @keyframes slideOut {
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
    }
    
    document.body.appendChild(notification);
    
    // Remove notification after 4 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease-out';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 4000);
}

// ===== Portfolio Item Click Handler =====

// ===== Parallax Effect for Hero Section =====
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const heroShapes = document.querySelectorAll('.shape');
    
    heroShapes.forEach((shape, index) => {
        const speed = (index + 1) * 0.1;
        shape.style.transform = `translateY(${scrolled * speed}px)`;
    });
});

// ===== Typing Effect for Hero Title (Optional Enhancement) =====
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.textContent = '';

    function type() {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }

    type();
}

// ===== Counter Animation for Stats =====
function animateCounter(element, target, duration = 2000) {
    const start = 0;
    const increment = target / (duration / 16);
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

// Trigger counter animation when stats come into view
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
            entry.target.classList.add('counted');
            const statItems = entry.target.querySelectorAll('.stat-item h3');
            
            statItems.forEach(item => {
                const target = parseInt(item.textContent);
                animateCounter(item, target);
            });
        }
    });
}, { threshold: 0.5 });

const heroStats = document.querySelector('.hero-stats');
if (heroStats) {
    statsObserver.observe(heroStats);
}

// ===== Smooth Reveal Animation on Load =====
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease-in';
        document.body.style.opacity = '1';
    }, 100);
});

// ===== Add Hover Effect to Service Cards =====
const serviceCards = document.querySelectorAll('.service-card');

serviceCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-10px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
    });
});

// ===== Lazy Loading for Images (if you add images later) =====
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.add('loaded');
                observer.unobserve(img);
            }
        });
    });
    
    const lazyImages = document.querySelectorAll('img[data-src]');
    lazyImages.forEach(img => imageObserver.observe(img));
}

// ===== Add Active State to Current Section =====
const sections = document.querySelectorAll('section[id]');

function scrollActive() {
    const scrollY = window.pageYOffset;
    
    sections.forEach(current => {
        const sectionHeight = current.offsetHeight;
        const sectionTop = current.offsetTop - 100;
        const sectionId = current.getAttribute('id');
        
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            document.querySelector('.nav-link[href*=' + sectionId + ']')?.classList.add('active');
        } else {
            document.querySelector('.nav-link[href*=' + sectionId + ']')?.classList.remove('active');
        }
    });
}

window.addEventListener('scroll', scrollActive);

// ===== Firebase Initialization Check =====
function checkFirebaseInitialization() {
    if (window.firebaseApp && window.firebaseAnalytics) {
        console.log('🔥 Firebase initialized successfully!');
        console.log('📊 Analytics tracking enabled');
    } else {
        console.log('⚠️ Firebase not initialized yet');
    }
}

// ===== Initialize =====
console.log('🚀 Website loaded successfully!');
console.log('💼 Professional Developer Portfolio');
console.log('🎨 Design inspired by modern digital agencies');
console.log('⚡ Built with HTML, CSS, and JavaScript');

// Check Firebase after a short delay to ensure it's loaded
setTimeout(checkFirebaseInitialization, 1000);
