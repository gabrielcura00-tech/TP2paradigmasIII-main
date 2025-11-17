/**
 * Módulo para comunicación con la API
 */
window.API = {
    baseURL: 'http://localhost/TP2paradigmasIII-main/backend',
    
    /**
     * Convierte valores numéricos de string a number
     */
    normalizeNumericFields: function(data) {
        if (Array.isArray(data)) {
            return data.map(item => this.normalizeNumericFields(item));
        } else if (data && typeof data === 'object') {
            const normalized = { ...data };
            
            // Convertir campos numéricos conocidos
            if ('cantidad' in normalized) {
                normalized.cantidad = Number(normalized.cantidad) || 0;
            }
            if ('precio' in normalized) {
                normalized.precio = Number(normalized.precio) || 0;
            }
            if ('product_id' in normalized) {
                normalized.product_id = Number(normalized.product_id) || 0;
            }
            if ('id' in normalized) {
                normalized.id = Number(normalized.id) || 0;
            }
            
            return normalized;
        }
        return data;
    },
    
    /**
     * Obtener todos los productos
     */
    getProducts: async function(featured = false) {
        try {
            const url = featured ? 
                `${this.baseURL}/products?featured=true` : 
                `${this.baseURL}/products`;
                
            const response = await fetch(url);
            const data = await response.json();
            
            if (data.success) {
                // Normalizar datos numéricos
                return this.normalizeNumericFields(data.data);
            } else {
                throw new Error(data.error || 'Error al obtener productos');
            }
        } catch (error) {
            console.error('Error en getProducts:', error);
            throw error;
        }
    },
    
    /**
     * Obtener carrito
     */
    getCart: async function() {
        try {
            const response = await fetch(`${this.baseURL}/cart`);
            const data = await response.json();
            
            if (data.success) {
                // Normalizar datos numéricos del carrito
                return this.normalizeNumericFields(data.data);
            } else {
                throw new Error(data.error || 'Error al obtener carrito');
            }
        } catch (error) {
            console.error('Error en getCart:', error);
            throw error;
        }
    },
    
    /**
     * Agregar producto al carrito
     */
    addToCart: async function(productId) {
        try {
            const response = await fetch(`${this.baseURL}/cart`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    product_id: productId
                })
            });
            const data = await response.json();
            
            if (data.success) {
                return data;
            } else {
                throw new Error(data.error || 'Error al agregar al carrito');
            }
        } catch (error) {
            console.error('Error en addToCart:', error);
            throw error;
        }
    },
    
    /**
     * Actualizar cantidad en carrito
     */
    updateCartItem: async function(productId, quantity) {
        try {
            const response = await fetch(`${this.baseURL}/cart-item`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    product_id: productId,
                    quantity: quantity
                })
            });
            const data = await response.json();
            
            if (data.success) {
                return data;
            } else {
                throw new Error(data.error || 'Error al actualizar carrito');
            }
        } catch (error) {
            console.error('Error en updateCartItem:', error);
            throw error;
        }
    },
    
    /**
     * Eliminar producto del carrito
     */
    removeFromCart: async function(productId) {
        try {
            const response = await fetch(`${this.baseURL}/cart-item?product_id=${productId}`, {
                method: 'DELETE'
            });
            const data = await response.json();
            
            if (data.success) {
                return data;
            } else {
                throw new Error(data.error || 'Error al eliminar del carrito');
            }
        } catch (error) {
            console.error('Error en removeFromCart:', error);
            throw error;
        }
    },
    
    /**
     * Vaciar carrito
     */
    clearCart: async function() {
        try {
            const response = await fetch(`${this.baseURL}/clear-cart`, {
                method: 'POST'
            });
            const data = await response.json();
            
            if (data.success) {
                return data;
            } else {
                throw new Error(data.error || 'Error al vaciar carrito');
            }
        } catch (error) {
            console.error('Error en clearCart:', error);
            throw error;
        }
    }
};