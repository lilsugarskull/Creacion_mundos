

// Variables
const menuToggle = document.getElementById('menuToggle');
const mainMenu = document.getElementById('mainMenu');
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('.seccion');
const lightModeBtn = document.getElementById('lightMode');
const darkModeBtn = document.getElementById('darkMode');
const searchForm = document.getElementById('searchForm');
const contactForm = document.getElementById('contactForm');

/**
 * Función para cambiar entre secciones
 * @param {string} sectionId - ID de la sección a mostrar
 */
function cambiarSeccion(sectionId) {
    // Oculta las secciones
    sections.forEach(section => {
        section.classList.remove('activa');
    });
    
    // Mostrar la sección seleccionada
    document.getElementById(sectionId).classList.add('activa');
    
    // Actualizar enlaces 
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('data-section') === sectionId) {
            link.classList.add('active');
        }
    });
    
    // Cerrar menú 
    if (window.innerWidth <= 768) {
        mainMenu.classList.remove('activo');
    }
    
    // Animar las tarjetas
    animarTarjetas();
}

/**
 * Función para animar las tarjetas de servicios
 */
function animarTarjetas() {
    const cards = document.querySelectorAll('.servicio-card');
    cards.forEach((card, index) => {
        card.style.animationDelay = `${index * 0.1}s`;
        card.style.animation = 'fadeIn 0.5s ease forwards';
    });
}

/**
 * Función para alternar modo claro/oscuro
 */
function toggleModoOscuro() {
    document.body.classList.toggle('dark-mode');
    
    // Guardar preferencia en localStorage
    if (document.body.classList.contains('dark-mode')) {
        localStorage.setItem('modo', 'oscuro');
    } else {
        localStorage.setItem('modo', 'claro');
    }
}

/**
 * Función para buscar contenido
 * @param {Event} event - Evento del formulario
 */
function buscar(event) {
    event.preventDefault();
    const searchTerm = document.getElementById('searchInput').value.trim();
    
    if (searchTerm) {
        alert(`Buscando: "${searchTerm}"\n(No estoy tan avanazada :p)`);
        
    } else {
        alert('Escribe de manera correcta tu busqueda');
    }
}

/**
 * Función para enviar formulario de contacto
 * @param {Event} event - Evento del formulario
 */
function enviarFormulario(event) {
    event.preventDefault();
    
    // Obtener datos 
    const nombre = document.getElementById('nombre').value;
    const email = document.getElementById('email').value;
    const proyecto = document.getElementById('proyecto').value;
    const mensaje = document.getElementById('mensaje').value;
    
    // Validar campos 
    if (!nombre || !email || !proyecto || !mensaje) {
        alert('Por favor, completa todos los campos del formulario');
        return;
    }
    
    // Envío 
    alert(`¡Gracias ${nombre}! Tu mensaje sobre "${proyecto}" ha sido enviado. Te contactaremos pronto a ${email}.`);
    
    // Limpieza
    contactForm.reset();
}

/**
 * Función para inicializar la aplicación
 */
function inicializarApp() {
    const modoGuardado = localStorage.getItem('modo');
    if (modoGuardado === 'oscuro') {
        document.body.classList.add('dark-mode');
    }
    
    // Navegación
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const sectionId = this.getAttribute('data-section');
            cambiarSeccion(sectionId);
        });
    });
    
    // Menú hamburguesa
    menuToggle.addEventListener('click', function() {
        mainMenu.classList.toggle('activo');
    });
    
    // Cambio de tema
    lightModeBtn.addEventListener('click', function() {
        document.body.classList.remove('dark-mode');
        localStorage.setItem('modo', 'claro');
    });
    
    darkModeBtn.addEventListener('click', function() {
        document.body.classList.add('dark-mode');
        localStorage.setItem('modo', 'oscuro');
    });
    
    // Formulario de búsqueda
    searchForm.addEventListener('submit', buscar);
    
    // Formulario de contacto
    contactForm.addEventListener('submit', enviarFormulario);

    animarTarjetas();
    
    // Cerrar menú al hacer click
    document.addEventListener('click', function(event) {
        if (window.innerWidth <= 768 && 
            !mainMenu.contains(event.target) && 
            !menuToggle.contains(event.target)) {
            mainMenu.classList.remove('activo');
        }
    });
}

document.addEventListener('DOMContentLoaded', inicializarApp);

window.addEventListener('resize', function() {
    if (window.innerWidth > 768) {
        mainMenu.classList.remove('activo');
    }
});

/*Una parte lo saque de interfaz dinamca, no fue facil, tuve que corregir con Deepseek porque algo no salia o tenia un error
... NO se me da bien JavaScript :D, links de tutoriales en el HTML*/ 