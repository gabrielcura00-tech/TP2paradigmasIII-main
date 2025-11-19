/**
 * Módulo para carrusel de productos en el catálogo - DEBUG
 */
class ProductCarousel {
    constructor() {
        console.log('🚗 Carrusel - Script cargado');
        this.init();
    }

    init() {
        console.log('🚗 Carrusel - Inicializando...');
        
        // Esperar más tiempo a que se cargue TODO
        setTimeout(() => {
            console.log('🚗 Carrusel - Buscando categorías...');
            this.debugCatalogStructure();
            this.initCategoryCarousels();
        }, 1500);
    }

    /**
     * Debug completo de la estructura del catálogo
     */
    debugCatalogStructure() {
        const catalog = document.getElementById('catalogProducts');
        console.log('🔍 DEBUG - Estructura completa del catálogo:');
        console.log('catalogProducts existe?:', !!catalog);
        console.log('Número de hijos:', catalog ? catalog.children.length : 0);
        
        if (catalog) {
            Array.from(catalog.children).forEach((child, index) => {
                console.log(`Hijo ${index}:`, {
                    tagName: child.tagName,
                    className: child.className,
                    innerHTML: child.innerHTML.substring(0, 200) + '...'
                });
            });
        }
    }

    /**
     * Inicializa carruseles por categoría
     */
    initCategoryCarousels() {
        const categorySections = document.querySelectorAll('.category-section');
        
        console.log('🎯 Categorías encontradas:', categorySections.length);
        
        if (categorySections.length === 0) {
            console.log('❌ NO se encontraron .category-section');
            // Buscar cualquier contenedor de productos
            const productContainers = document.querySelectorAll('.product-grid, [class*="product"], [class*="grid"]');
            console.log('🔍 Otros contenedores encontrados:', productContainers.length);
            return;
        }
        
        categorySections.forEach((section, index) => {
            console.log(`\n🔍 Analizando categoría ${index + 1}:`);
            console.log(' - Clases:', section.className);
            console.log(' - HTML:', section.innerHTML.substring(0, 300));
            
            // Buscar grid de productos de diferentes formas
            const productGrid = section.querySelector('.product-grid') || 
                               section.querySelector('.grid') ||
                               section.querySelector('[class*="product"]') ||
                               section.querySelector('[class*="grid"]');
            
            console.log(' - Product grid encontrado?:', !!productGrid);
            if (productGrid) {
                console.log(' - Número de productos:', productGrid.children.length);
                console.log(' - Primer producto:', productGrid.children[0] ? productGrid.children[0].className : 'N/A');
                
                if (productGrid.children.length > 3) {
                    console.log(`📦 CONVIRTIENDO categoría ${index + 1} a carrusel`);
                    this.convertToCarousel(productGrid);
                }
            }
        });
    }

    /**
     * Convierte un grid de productos en carrusel
     */
    convertToCarousel(productGrid) {
        try {
            console.log('🔄 Iniciando conversión a carrusel...');
            
            // Agregar clase para estilos del carrusel
            productGrid.classList.add('product-carousel');
            console.log('✅ Clase product-carousel agregada');
            
            // Inicializar Slick Carousel
            $(productGrid).slick({
                dots: true,
                arrows: true,
                infinite: true,
                speed: 300,
                slidesToShow: 3,
                slidesToScroll: 1,
                responsive: [
                    {
                        breakpoint: 1024,
                        settings: {
                            slidesToShow: 2,
                            slidesToScroll: 1
                        }
                    },
                    {
                        breakpoint: 768,
                        settings: {
                            slidesToShow: 1,
                            slidesToScroll: 1
                        }
                    }
                ]
            });

            console.log('✅ Carrusel Slick inicializado correctamente');
        } catch (error) {
            console.error('❌ Error al inicializar carrusel:', error);
        }
    }
}

// Inicializar el carrusel
new ProductCarousel();