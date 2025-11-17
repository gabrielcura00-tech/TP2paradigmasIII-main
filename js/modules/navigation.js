/**
 * Módulo de navegación - Versión inteligente con rutas dinámicas
 */
function Navigation() {
    this.currentPage = document.body.dataset.page;
    this.baseItems = [
        { path: 'index.html', label: 'Inicio', icon: '🏠' },
        { path: 'catalogo.html', label: 'Catálogo', icon: '🛍️' },
        { path: 'listado-box.html', label: 'Vista Cuadrícula', icon: '🔲' },
        { path: 'listado-tabla.html', label: 'Vista Tabla', icon: '📊' },
        { path: 'comprar.html', label: 'Carrito', icon: '🛒' }
    ];
}

Navigation.prototype = {
    /**
     * Detecta si estamos en la carpeta pages/
     */
    isInPagesFolder: function() {
        const path = window.location.pathname;
        return path.includes('/pages/') || path.includes('TP2paradigmasIII-main/pages/');
    },

    /**
     * Ajusta las rutas según la ubicación actual
     */
    getAdjustedPath: function(originalPath) {
        if (this.isInPagesFolder()) {
            // Si estamos en /pages/, las rutas son directas excepto index
            if (originalPath === 'index.html') {
                return '../index.html';
            }
            return originalPath;
        } else {
            // Si estamos en raíz, agregamos pages/ a todo excepto index
            if (originalPath === 'index.html') {
                return originalPath;
            }
            return 'pages/' + originalPath;
        }
    },

    /**
     * Carga el header en la página
     */
    loadHeader: function() {
        const headerElement = document.getElementById('mainHeader');
        if (!headerElement) return;

        const currentPath = this.getCurrentPath();
        
        headerElement.innerHTML = `
            <div class="container">
                <div class="header-content">
                    <div class="logo">
                        <div class="logo-icon">🧵</div>
                        <div class="logo-text">Telas & Bordados</div>
                    </div>
                    
                    <nav class="nav">
                        <ul class="nav-menu">
                            ${this.baseItems.map(item => {
                                const adjustedPath = this.getAdjustedPath(item.path);
                                const isActive = currentPath === item.path;
                                
                                return `
                                <li>
                                    <a href="${adjustedPath}" 
                                       class="nav-link ${isActive ? 'active' : ''}"
                                       data-nav-item="${item.label}">
                                        ${item.icon} ${item.label}
                                    </a>
                                </li>
                            `}).join('')}
                        </ul>
                    </nav>
                    
                    <div class="header-actions">
                        <button class="action-btn cart-btn" title="Carrito" data-cart-toggle>
                            🛒
                            <span class="cart-count" style="display: none;">0</span>
                        </button>
                        <button class="mobile-menu-btn" data-mobile-menu-toggle>
                            ☰
                        </button>
                    </div>
                </div>
            </div>
        `;

        this.setupHeaderEvents();
        this.setupScrollEffects();
    },

    /**
     * Carga el footer en la página
     */
    loadFooter: function() {
        const footerElement = document.getElementById('mainFooter');
        if (!footerElement) return;

        footerElement.innerHTML = `
            <div class="container">
                <div class="footer-content">
                    <div class="footer-grid">
                        <!-- Brand Section -->
                        <div class="footer-section footer-brand">
                            <div class="logo">
                                <div class="logo-icon2">🧵</div>
                                <div class="color_cambio logo-text">Telas & Bordados</div>
                            </div>
                            <p class="footer-description">
                                Artesanías únicas hechas a mano con amor y tradición. 
                                Cada pieza cuenta una historia especial.
                            </p>
                        </div>

                        <!-- Quick Links -->
                        <div class="footer-section">
                            <h4>Enlaces Rápidos</h4>
                            <ul class="footer-links">
                                <li><a href="${this.getAdjustedPath('index.html')}">Inicio</a></li>
                                <li><a href="${this.getAdjustedPath('catalogo.html')}">Catálogo</a></li>
                                <li><a href="${this.getAdjustedPath('listado-box.html')}">Vista Cuadrícula</a></li>
                                <li><a href="${this.getAdjustedPath('listado-tabla.html')}">Vista Tabla</a></li>
                            </ul>
                        </div>

                        <!-- Categories -->
                        <div class="footer-section">
                            <h4>Categorías</h4>
                            <ul class="footer-links">
                                <li><a href="${this.getAdjustedPath('catalogo.html')}?category=Carteras">Carteras</a></li>
                                <li><a href="${this.getAdjustedPath('catalogo.html')}?category=Bolsos">Bolsos</a></li>
                                <li><a href="${this.getAdjustedPath('catalogo.html')}?category=Accesorios">Accesorios</a></li>
                            </ul>
                        </div>

                        <!-- Contact Info -->
                        <div class="footer-section">
                            <h4>Contacto</h4>
                            <ul class="contact-info">
                                <li>📧 infoqueti@telasbordados.com</li>
                                <li>📞 +52 55 1234 5678</li>
                                <li>📍 Ciudad de Posadas</li>
                                <li>🕒 Lun-Vie: 9:00 - 18:00</li>
                            </ul>
                        </div>
                    </div>

                    <div class="footer-bottom">
                        <p>&copy; 2024 Telas y Bordados. Todos los derechos reservados.</p>
                    </div>
                </div>
            </div>
        `;
    },

    /**
     * Configura eventos del header
     */
    setupHeaderEvents: function() {
        // Mobile menu toggle
        const mobileMenuBtn = document.querySelector('[data-mobile-menu-toggle]');
        const navMenu = document.querySelector('.nav-menu');
        
        if (mobileMenuBtn && navMenu) {
            mobileMenuBtn.addEventListener('click', () => {
                navMenu.classList.toggle('open');
                mobileMenuBtn.textContent = navMenu.classList.contains('open') ? '✕' : '☰';
            });
        }

        // Cart toggle only
        this.setupActionButtons();
        
        // Close mobile menu when clicking outside
        this.setupClickOutside();
    },

    /**
     * Configura botones de acción (solo carrito ahora)
     */
    setupActionButtons: function() {
        const cartToggle = document.querySelector('[data-cart-toggle]');

        if (cartToggle) {
            cartToggle.addEventListener('click', () => {
                const cartPath = this.getAdjustedPath('comprar.html');
                window.location.href = cartPath;
            });
        }
    },

    /**
     * Configura efectos de scroll
     */
    setupScrollEffects: function() {
        const header = document.querySelector('.main-header');
        
        if (header) {
            let lastScrollY = window.scrollY;
            
            window.addEventListener('scroll', () => {
                if (window.scrollY > 100) {
                    header.classList.add('scrolled');
                } else {
                    header.classList.remove('scrolled');
                }

                lastScrollY = window.scrollY;
            });
        }
    },

    /**
     * Configura cierre al hacer click fuera del menú móvil
     */
    setupClickOutside: function() {
        document.addEventListener('click', (e) => {
            const navMenu = document.querySelector('.nav-menu');
            const mobileMenuBtn = document.querySelector('[data-mobile-menu-toggle]');
            
            if (navMenu && navMenu.classList.contains('open') && 
                !navMenu.contains(e.target) && 
                !mobileMenuBtn.contains(e.target)) {
                navMenu.classList.remove('open');
                mobileMenuBtn.textContent = '☰';
            }
        });
    },

    /**
     * Obtiene la ruta actual
     */
    getCurrentPath: function() {
        return window.location.pathname.split('/').pop() || 'index.html';
    }
};

// Hacer disponible globalmente
window.Navigation = Navigation;