/**
 * Módulo para carrusel de productos en el catálogo
 */
class ProductCarousel {
    constructor() {
        this.init();
    }

    init() {
        // Esperar a que se cargue el catálogo
        document.addEventListener('DOMContentLoaded', () => {
            this.waitForCatalog();
        });
    }

    waitForCatalog() {
        // Verificar cada 500ms si el catálogo se cargó
        const checkInterval = setInterval(() => {
            const catalogProducts = document.getElementById('catalogProducts');
            if (catalogProducts && catalogProducts.children.length > 0) {
                clearInterval(checkInterval);
                this.initCategoryCarousels();
            }
        }, 500);
    }

    /**
     * Inicializa carruseles por categoría
     */
    initCategoryCarousels() {
        const categorySections = document.querySelectorAll('.category-section');
        
        console.log('🎯 Inicializando carruseles para', categorySections.length, 'categorías');
        
        categorySections.forEach((section, index) => {
            const productGrid = section.querySelector('.product-grid');
            if (productGrid && productGrid.children.length > 3) {
                console.log(`📦 Convertiendo categoría ${index + 1} a carrusel (${productGrid.children.length} productos)`);
                this.convertToCarousel(productGrid, section);
            }
        });
    }

    /**
     * Convierte un grid de productos en carrusel
     */
    convertToCarousel(productGrid, section) {
        // Agregar clase para estilos del carrusel
        productGrid.classList.add('product-carousel');
        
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

        console.log('✅ Carrusel inicializado');
    }
}

// Inicializar el carrusel
new ProductCarousel();