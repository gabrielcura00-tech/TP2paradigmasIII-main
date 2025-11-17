// Utilidades generales para la aplicación - Versión sin módulos ES6

// Objeto global para almacenar todas las utilidades
window.Helpers = {
    /**
     * Muestra la pantalla de carga
     */
    showLoading: function() {
        const loadingScreen = document.getElementById('loadingScreen');
        if (loadingScreen) {
            loadingScreen.classList.remove('hidden');
        }
    },

    /**
     * Oculta la pantalla de carga
     */
    hideLoading: function() {
        const loadingScreen = document.getElementById('loadingScreen');
        if (loadingScreen) {
            loadingScreen.classList.add('hidden');
        }
    },

    /**
     * Formatea un precio numérico a formato de moneda
     */
    formatPrice: function(price, currency = 'MXN') {
        return new Intl.NumberFormat('es-MX', {
            style: 'currency',
            currency: currency
        }).format(price);
    },

    /**
     * Debounce function para optimizar eventos
     */
    debounce: function(func, wait, immediate) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                timeout = null;
                if (!immediate) func(...args);
            };
            const callNow = immediate && !timeout;
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
            if (callNow) func(...args);
        };
    },

    /**
     * Throttle function para limitar la frecuencia de ejecución
     */
    throttle: function(func, limit) {
        let inThrottle;
        return function(...args) {
            if (!inThrottle) {
                func.apply(this, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        };
    },

    /**
     * Genera un ID único
     */
    generateId: function() {
        return Date.now().toString(36) + Math.random().toString(36).substr(2);
    },

    /**
     * Guarda datos en el localStorage
     */
    saveToStorage: function(key, data) {
        try {
            localStorage.setItem(key, JSON.stringify(data));
            return true;
        } catch (error) {
            console.error('Error guardando en localStorage:', error);
            return false;
        }
    },

    /**
     * Carga datos del localStorage
     */
    loadFromStorage: function(key) {
        try {
            const data = localStorage.getItem(key);
            return data ? JSON.parse(data) : null;
        } catch (error) {
            console.error('Error cargando desde localStorage:', error);
            return null;
        }
    },

    /**
     * Remueve datos del localStorage
     */
    removeFromStorage: function(key) {
        try {
            localStorage.removeItem(key);
            return true;
        } catch (error) {
            console.error('Error removiendo del localStorage:', error);
            return false;
        }
    },

    /**
     * Capitaliza la primera letra de un string
     */
    capitalize: function(str) {
        return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
    },

    /**
     * Formatea una fecha
     */
    formatDate: function(date, options = {}) {
        const defaultOptions = {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        };
        
        return new Date(date).toLocaleDateString('es-MX', { ...defaultOptions, ...options });
    },

    /**
     * Calcula el porcentaje de descuento
     */
    calculateDiscount: function(originalPrice, currentPrice) {
        return Math.round(((originalPrice - currentPrice) / originalPrice) * 100);
    },

    /**
     * Detecta si el dispositivo es móvil
     */
    isMobile: function() {
        return window.innerWidth <= 768;
    },

    /**
     * Retarda la ejecución (sleep)
     */
    sleep: function(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }
};