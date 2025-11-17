// Módulo principal simplificado
function App() {
    this.currentPage = document.body.dataset.page;
    this.modules = {};
    this.init();
}

App.prototype = {
    /**
     * Inicializa la aplicación
     */
    init: function() {
        try {
            console.log('🚀 Iniciando aplicación...');
            
            // Inicializar módulos
            this.initializeModules();
            
            // Cargar componentes comunes
            this.loadCommonComponents();
            
            // Inicializar página específica
            this.initializePage();
            
            console.log('✅ Aplicación inicializada correctamente');
        } catch (error) {
            console.error('❌ Error al inicializar la aplicación:', error);
        }
    },

    /**
     * Inicializa todos los módulos
     */
    initializeModules: function() {
        this.modules.navigation = new window.Navigation();
        this.modules.cart = new window.Cart();
        // ELIMINADO: this.modules.favorites = new window.Favorites();
    },

    /**
     * Carga componentes comunes (header, footer)
     */
    loadCommonComponents: function() {
        // Cargar header y footer
        if (window.Navigation) {
            const nav = new window.Navigation();
            nav.loadHeader();
            nav.loadFooter();
        }
        
        // Actualizar contadores
        if (window.Cart) {
            const cart = new window.Cart();
            cart.updateCartCount();
        }
    },

    /**
     * Inicializa la página específica
     */
    initializePage: function() {
        console.log('🎯 DETECTANDO PÁGINA...');
        
        // Verificar elementos en la página para determinar qué cargar
        const hasFeaturedProducts = document.getElementById('featuredProducts');
        const hasCatalogProducts = document.getElementById('catalogProducts');
        const hasTableProducts = document.getElementById('tableProducts');
        const hasCartContainer = document.querySelector('[data-cart-container]');
        const hasNewsletter = document.getElementById('newsletterForm');
        
        console.log('🔍 Elementos encontrados:');
        console.log('  - featuredProducts:', !!hasFeaturedProducts);
        console.log('  - catalogProducts:', !!hasCatalogProducts);
        console.log('  - tableProducts:', !!hasTableProducts);
        console.log('  - cartContainer:', !!hasCartContainer);
        console.log('  - newsletterForm:', !!hasNewsletter);
        
        // Decidir qué página inicializar basado en los elementos presentes
        if (hasFeaturedProducts && hasNewsletter) {
            console.log('🏠 Página: HOME (productos destacados + newsletter)');
            this.initializeHomePage();
        } else if (hasCartContainer) {
            console.log('🛒 Página: CARRITO');
            this.initializeCheckoutPage();
        } else if (hasTableProducts) {
            console.log('📊 Página: VISTA TABLA');
            this.initializeCatalogPage();
        } else if (hasCatalogProducts) {
            console.log('🏪 Página: CATÁLOGO/VISTA CUADRÍCULA');
            this.initializeCatalogPage();
        } else {
            console.log('❓ Página desconocida, verificando URL...');
            
            // Último recurso: verificar por URL
            const path = window.location.pathname;
            if (path.includes('catalogo.html') || path.includes('catalog')) {
                console.log('🏪 Página: CATÁLOGO (detectado por URL)');
                this.initializeCatalogPage();
            } else if (path.includes('index.html') || path.endsWith('/')) {
                console.log('🏠 Página: HOME (detectado por URL)');
                this.initializeHomePage();
            } else {
                console.log('⚠️  No se pudo determinar la página');
            }
        }
    },

    /**
     * Inicializa la página de inicio
     */
    initializeHomePage: function() {
        console.log('🏠 Inicializando página de inicio');
        
        // Cargar productos destacados DESDE MYSQL
        this.loadFeaturedProducts();
        
        // Configurar newsletter
        this.setupNewsletter();
    },

    /**
     * Inicializa la página de catálogo
     */
    initializeCatalogPage: function() {
        console.log('🏪 Inicializando página de catálogo');
        
        // Verificar qué tipo de vista debemos cargar
        const isGridView = document.querySelector('.products-grid');
        const isTableView = document.querySelector('.table-view');
        const hasCategories = document.querySelector('.catalog-products');
        
        console.log('🔍 Tipo de vista:', {
            grid: !!isGridView,
            table: !!isTableView,
            categories: !!hasCategories
        });
        
        if (isTableView) {
            this.loadTableView();
        } else if (isGridView && !hasCategories) {
            this.loadGridView();
        } else {
            // Vista por categorías (la que ya tenemos)
            this.loadCatalogProducts();
        }
    },

    /**
     * Inicializa la página de checkout/carrito
     */
    initializeCheckoutPage: function() {
        console.log('🛒 Inicializando página de carrito');
        
        // Renderizar el carrito
        if (this.modules.cart) {
            this.modules.cart.renderCart();
        }
    },

    /**
     * CARGA PRODUCTOS DESTACADOS DESDE MYSQL
     */
    loadFeaturedProducts: async function() {
        console.log('📦 Intentando cargar productos destacados desde MySQL...');
        
        const container = document.getElementById('featuredProducts');
        if (!container) {
            console.error('❌ No se encontró el contenedor featuredProducts');
            return;
        }

        try {
            // Obtener productos destacados desde la API
            const featuredProducts = await window.API.getProducts(true);
            console.log('🎯 Productos destacados encontrados:', featuredProducts);

            if (featuredProducts.length === 0) {
                container.innerHTML = '<p>No hay productos destacados disponibles</p>';
                return;
            }

            // Generar HTML de los productos
            container.innerHTML = featuredProducts.map(product => `
                <div class="product-card" data-product-id="${product.id}">
                    <div class="product-image">
                        <img src="${product.imagen}" alt="${product.nombre}" loading="lazy">
                        <span class="featured-badge">Destacado</span>
                    </div>
                    <div class="product-info">
                        <h3 class="product-title">${product.nombre}</h3>
                        <p class="product-category">${product.categoria}</p>
                        <p class="product-description">${product.descripcion}</p>
                        <div class="product-rating">
                            <span class="stars">${'⭐'.repeat(Math.floor(product.rating))}${product.rating % 1 >= 0.5 ? '✨' : ''}</span>
                            <span class="rating-value">${product.rating}</span>
                        </div>
                        <div class="product-price">
                            <span class="current-price">$${product.precio}</span>
                        </div>
                        <button class="btn btn-primary add-to-cart-btn" data-product-id="${product.id}">
                            Agregar al Carrito
                        </button>
                    </div>
                </div>
            `).join('');

            console.log('✅ Productos destacados cargados exitosamente desde MySQL');
            this.setupProductEvents();
        } catch (error) {
            console.error('❌ Error al cargar productos destacados:', error);
            container.innerHTML = '<p>Error al cargar productos destacados</p>';
        }
    },

    /**
     * CARGA CATÁLOGO COMPLETO ORGANIZADO POR CATEGORÍA DESDE MYSQL
     */
    loadCatalogProducts: async function() {
        console.log('📦 Cargando catálogo completo desde MySQL...');
        
        const container = document.getElementById('catalogProducts');
        if (!container) {
            console.error('❌ No se encontró el contenedor catalogProducts');
            return;
        }

        try {
            // Obtener todos los productos desde la API
            const allProducts = await window.API.getProducts();
            console.log('📊 Total de productos desde MySQL:', allProducts.length);

            // Agrupar productos por categoría
            const productsByCategory = {};
            allProducts.forEach(product => {
                if (!productsByCategory[product.categoria]) {
                    productsByCategory[product.categoria] = [];
                }
                productsByCategory[product.categoria].push(product);
            });

            // Generar HTML del catálogo
            let catalogHTML = '';
            const categories = Object.keys(productsByCategory).sort();
            
            categories.forEach(category => {
                const products = productsByCategory[category];
                
                catalogHTML += `
                    <div class="category-section">
                        <h2 class="category-title">${category}</h2>
                        <div class="products-grid">
                            ${products.map(product => `
                                <div class="product-card" data-product-id="${product.id}">
                                    <div class="product-image">
                                        <img src="${product.imagen}" alt="${product.nombre}" loading="lazy">
                                        ${product.destacado == 1 ? '<span class="featured-badge">Destacado</span>' : ''}
                                    </div>
                                    <div class="product-info">
                                        <h3 class="product-title">${product.nombre}</h3>
                                        <p class="product-description">${product.descripcion}</p>
                                        <div class="product-rating">
                                            <span class="stars">${'⭐'.repeat(Math.floor(product.rating))}${product.rating % 1 >= 0.5 ? '✨' : ''}</span>
                                            <span class="rating-value">${product.rating}</span>
                                        </div>
                                        <div class="product-price">
                                            <span class="current-price">$${product.precio}</span>
                                        </div>
                                        <button class="btn btn-primary add-to-cart-btn" data-product-id="${product.id}">
                                            Agregar al Carrito
                                        </button>
                                    </div>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                `;
            });

            container.innerHTML = catalogHTML;
            console.log('✅ Catálogo cargado exitosamente desde MySQL');
            this.setupProductEvents();
        } catch (error) {
            console.error('❌ Error al cargar catálogo:', error);
            container.innerHTML = '<p>Error al cargar el catálogo</p>';
        }
    },

    /**
     * CARGA VISTA CUADRÍCULA DESDE MYSQL
     */
    loadGridView: async function() {
        console.log('🔲 Cargando vista cuadrícula desde MySQL...');
        
        const container = document.getElementById('catalogProducts');
        if (!container) {
            console.error('❌ No se encontró el contenedor para vista cuadrícula');
            return;
        }

        try {
            const allProducts = await window.API.getProducts();
            console.log('📦 Productos para cuadrícula desde MySQL:', allProducts.length);

            // Generar HTML de cuadrícula simple
            container.innerHTML = allProducts.map(product => `
                <div class="product-card" data-product-id="${product.id}">
                    <div class="product-image">
                        <img src="${product.imagen}" alt="${product.nombre}" loading="lazy">
                        ${product.destacado == 1 ? '<span class="featured-badge">Destacado</span>' : ''}
                    </div>
                    <div class="product-info">
                        <h3 class="product-title">${product.nombre}</h3>
                        <p class="product-category">${product.categoria}</p>
                        <p class="product-description">${product.descripcion}</p>
                        <div class="product-rating">
                            <span class="stars">${'⭐'.repeat(Math.floor(product.rating))}${product.rating % 1 >= 0.5 ? '✨' : ''}</span>
                            <span class="rating-value">${product.rating}</span>
                        </div>
                        <div class="product-price">
                            <span class="current-price">$${product.precio}</span>
                        </div>
                        <button class="btn btn-primary add-to-cart-btn" data-product-id="${product.id}">
                            Agregar al Carrito
                        </button>
                    </div>
                </div>
            `).join('');

            this.updateResultsCount(allProducts.length);
            this.setupProductEvents();
            console.log('✅ Vista cuadrícula cargada desde MySQL');
        } catch (error) {
            console.error('❌ Error al cargar vista cuadrícula:', error);
            container.innerHTML = '<p>Error al cargar productos</p>';
        }
    },

    /**
     * CARGA VISTA TABLA DESDE MYSQL
     */
    loadTableView: async function() {
        console.log('📊 Cargando vista tabla desde MySQL...');
        
        const container = document.getElementById('tableProducts');
        if (!container) {
            console.error('❌ No se encontró tableProducts');
            return;
        }

        try {
            const allProducts = await window.API.getProducts();
            console.log('📦 Productos para tabla desde MySQL:', allProducts.length);

            // Generar HTML de tabla
            container.innerHTML = allProducts.map(product => `
                <tr>
                    <td>
                        <div class="table-product">
                            <div class="table-product-image">
                                <img src="${product.imagen}" alt="${product.nombre}">
                            </div>
                            <div>
                                <strong>${product.nombre}</strong>
                                <div class="product-description">${product.descripcion}</div>
                            </div>
                        </div>
                    </td>
                    <td>${product.categoria}</td>
                    <td>
                        <div class="product-price">
                            <span class="current-price">$${product.precio}</span>
                        </div>
                    </td>
                    <td>
                        <div class="stock-info">
                            <span class="in-stock">En stock</span>
                        </div>
                    </td>
                    <td>
                        <div class="rating">
                            ${'⭐'.repeat(Math.floor(product.rating))}${product.rating % 1 >= 0.5 ? '✨' : ''}
                            <span>${product.rating}</span>
                        </div>
                    </td>
                    <td>
                        <div class="table-actions">
                            <button class="btn btn-primary btn-sm add-to-cart-btn" data-product-id="${product.id}">
                                Agregar
                            </button>
                        </div>
                    </td>
                </tr>
            `).join('');

            this.updateResultsCount(allProducts.length);
            this.setupTableEvents();
            console.log('✅ Vista tabla cargada desde MySQL');
        } catch (error) {
            console.error('❌ Error al cargar vista tabla:', error);
            container.innerHTML = '<tr><td colspan="6">Error al cargar productos</td></tr>';
        }
    },

    /**
     * Configura eventos de los productos
     */
    setupProductEvents: function() {
        const buttons = document.querySelectorAll('.add-to-cart-btn');
        console.log('🔘 Botones encontrados:', buttons.length);
        
        buttons.forEach(button => {
            button.addEventListener('click', async (e) => {
                const productId = parseInt(button.dataset.productId);
                console.log('🛒 Agregando producto al carrito:', productId);
                await this.addToCart(productId);
            });
        });
    },

    /**
     * Configura eventos para la tabla
     */
    setupTableEvents: function() {
        const buttons = document.querySelectorAll('#tableProducts .add-to-cart-btn');
        console.log('🔘 Botones en tabla:', buttons.length);
        
        buttons.forEach(button => {
            button.addEventListener('click', async (e) => {
                const productId = parseInt(button.dataset.productId);
                console.log('🛒 Agregando producto desde tabla:', productId);
                await this.addToCart(productId);
            });
        });
    },

    /**
     * AGREGAR PRODUCTO AL CARRITO (MYSQL)
     */
    addToCart: async function(productId) {
        console.log('➕ Agregando producto ID a MySQL:', productId);
        
        try {
            const result = await window.API.addToCart(productId);
            alert('¡Producto agregado al carrito!');
            this.updateCartCount();
        } catch (error) {
            console.error('❌ Error al agregar al carrito:', error);
            alert('Error al agregar producto al carrito');
        }
    },

    /**
     * Actualizar contador del carrito (MYSQL)
     */
    updateCartCount: async function() {
        try {
            const cartItems = await window.API.getCart();
            const totalItems = cartItems.reduce((sum, item) => sum + item.cantidad, 0);
            const cartCount = document.querySelector('.cart-count');
            
            if (cartCount) {
                cartCount.textContent = totalItems;
                cartCount.style.display = totalItems > 0 ? 'inline' : 'none';
            }
        } catch (error) {
            console.error('❌ Error al actualizar contador del carrito:', error);
        }
    },

    /**
     * Actualiza el contador de resultados
     */
    updateResultsCount: function(totalProducts) {
        const resultsCount = document.querySelector('[data-results-count]');
        if (resultsCount) {
            resultsCount.textContent = `${totalProducts} producto${totalProducts !== 1 ? 's' : ''} encontrado${totalProducts !== 1 ? 's' : ''}`;
        }
    },

    /**
     * Configura el formulario de newsletter
     */
    setupNewsletter: function() {
        const newsletterForm = document.getElementById('newsletterForm');
        if (newsletterForm) {
            newsletterForm.addEventListener('submit', (e) => {
                e.preventDefault();
                const email = newsletterForm.querySelector('input[type="email"]').value;
                
                if (window.Validators && window.Validators.validateEmail) {
                    if (!window.Validators.validateEmail(email)) {
                        alert('Por favor ingresa un email válido');
                        return;
                    }
                }
                
                alert('¡Te has suscrito exitosamente!');
                newsletterForm.reset();
            });
        }
    }
};

// Inicializar aplicación cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', function() {
    console.log('📄 DOM cargado, iniciando aplicación...');
    window.app = new App();
});

// Forzar ocultar loading después de 2 segundos (por si acaso)
setTimeout(function() {
    const loadingScreen = document.getElementById('loadingScreen');
    if (loadingScreen) {
        loadingScreen.style.display = 'none';
    }
}, 2000);