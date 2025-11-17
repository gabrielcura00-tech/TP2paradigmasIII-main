/**
 * Módulo del carrito de compras (MySQL Version)
 */
function Cart() {
    this.container = document.querySelector('[data-cart-container]');
    this.summaryContainer = document.querySelector('[data-checkout-summary]');
    this.cartItems = []; // Ahora se carga desde MySQL
}

Cart.prototype = {
    /**
     * Carga el carrito desde MySQL
     */
    loadCart: async function() {
        try {
            this.cartItems = await window.API.getCart();
            return this.cartItems;
        } catch (error) {
            console.error('❌ Error al cargar carrito:', error);
            this.cartItems = [];
            return [];
        }
    },

    /**
     * Verifica si el carrito está vacío
     */
    isEmpty: function() {
        return this.cartItems.length === 0;
    },

    /**
     * Actualiza el contador del carrito en el header
     */
    updateCartCount: async function() {
        try {
            const cartItems = await window.API.getCart();
            const totalItems = cartItems.reduce((sum, item) => sum + Number(item.cantidad), 0);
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
     * Renderiza el carrito en la página
     */
    renderCart: async function() {
        if (!this.container) return;

        try {
            await this.loadCart();

            if (this.isEmpty()) {
                this.renderEmptyCart();
                if (this.summaryContainer) {
                    this.summaryContainer.style.display = 'none';
                }
                return;
            }

            this.container.innerHTML = this.generateCartHTML();
            
            // Asegurarse de que el summary container exista y sea visible
            if (this.summaryContainer) {
                this.summaryContainer.innerHTML = this.generateSummaryHTML();
                this.summaryContainer.style.display = 'block';
            } else {
                console.warn('⚠️ No se encontró el contenedor del resumen');
                // Si no existe, crear uno temporal
                this.createTemporarySummary();
            }
            
            this.setupCartEvents();
        } catch (error) {
            console.error('❌ Error al renderizar carrito:', error);
            this.container.innerHTML = '<p>Error al cargar el carrito</p>';
        }
    },

    /**
     * Crea un resumen temporal si no existe el contenedor
     */
    createTemporarySummary: function() {
        const summaryHTML = this.generateSummaryHTML();
        // Insertar después del carrito o al final del container
        this.container.insertAdjacentHTML('beforeend', summaryHTML);
    },

    /**
     * Renderiza carrito vacío
     */
    renderEmptyCart: function() {
        this.container.innerHTML = `
            <div class="empty-cart">
                <div class="empty-cart-icon">🛒</div>
                <h2>Tu carrito está vacío</h2>
                <p>Agrega algunos productos increíbles para comenzar</p>
                <a href="../pages/catalogo.html" class="btn btn-primary">Explorar Productos</a>
            </div>
        `;
    },

    /**
     * Genera HTML del carrito
     */
    generateCartHTML: function() {
        return `
            <div class="cart-section">
                <h2>Tu Carrito de Compras</h2>
                <div class="cart-items">
                    ${this.cartItems.map(item => this.generateCartItemHTML(item)).join('')}
                </div>
                <div class="cart-actions">
                    <button class="btn btn-secondary" onclick="window.app.modules.cart.clearCart()">
                        Vaciar Carrito
                    </button>
                    <a href="../pages/catalogo.html" class="btn btn-outline">Seguir Comprando</a>
                </div>
            </div>
        `;
    },

    /**
     * Genera HTML de un item del carrito
     */
    generateCartItemHTML: function(item) {
        const subtotal = Number(item.precio) * Number(item.cantidad);
        
        return `
            <div class="cart-item" data-product-id="${item.product_id}">
                <div class="item-image">
                    <img src="${item.imagen}" alt="${item.nombre}" class="cart-product-image">
                </div>
                <div class="item-details">
                    <h3 class="item-title">${item.nombre}</h3>
                    <div class="item-price">$${item.precio}</div>
                </div>
                <div class="item-quantity">
                    <button class="quantity-btn" onclick="window.app.modules.cart.decreaseQuantity(${item.product_id})">-</button>
                    <span class="quantity">${item.cantidad}</span>
                    <button class="quantity-btn" onclick="window.app.modules.cart.increaseQuantity(${item.product_id})">+</button>
                </div>
                <div class="item-subtotal">
                    $${subtotal.toFixed(2)}
                </div>
                <div class="item-actions">
                    <button class="remove-btn" onclick="window.app.modules.cart.removeItem(${item.product_id})" title="Eliminar">
                        🗑️
                    </button>
                </div>
            </div>
        `;
    },

    /**
     * Genera HTML del resumen
     */
    generateSummaryHTML: function() {
        const subtotal = this.calculateSubtotal();
        const shipping = this.calculateShipping();
        const total = subtotal + shipping;

        return `
            <div class="order-summary">
                <h3>Resumen del Pedido</h3>
                <div class="summary-line">
                    <span>Subtotal</span>
                    <span>$${subtotal.toFixed(2)}</span>
                </div>
                <div class="summary-line">
                    <span>Envío</span>
                    <span>${shipping === 0 ? 'Gratis' : '$' + shipping.toFixed(2)}</span>
                </div>
                <div class="summary-line total">
                    <span>Total</span>
                    <span>$${total.toFixed(2)}</span>
                </div>
                <button class="btn btn-primary btn-large" onclick="window.app.modules.cart.proceedToCheckout()">
                    Proceder al Pago
                </button>
                <p class="shipping-note">
                    📦 Envío gratis en compras mayores a $2000
                </p>
            </div>
        `;
    },

    /**
     * Calcula el subtotal
     */
    calculateSubtotal: function() {
        return this.cartItems.reduce((sum, item) => {
            return sum + (Number(item.precio) * Number(item.cantidad));
        }, 0);
    },

    /**
     * Calcula el costo de envío
     */
    calculateShipping: function() {
        const subtotal = this.calculateSubtotal();
        return subtotal > 2000 ? 0 : 300; // Envío gratis sobre $2000
    },

    /**
     * Configura eventos del carrito
     */
    setupCartEvents: function() {
        // Los eventos ya están configurados via onclick
    },

    /**
     * Aumenta cantidad de un producto
     */
    increaseQuantity: async function(productId) {
        try {
            const item = this.cartItems.find(item => item.product_id === productId);
            if (item) {
                const newQuantity = Number(item.cantidad) + 1;
                await window.API.updateCartItem(productId, newQuantity);
                await this.renderCart();
                await this.updateCartCount();
                this.showMessage('Cantidad actualizada');
            }
        } catch (error) {
            console.error('❌ Error al aumentar cantidad:', error);
            this.showMessage('Error al actualizar cantidad', true);
        }
    },

    /**
     * Disminuye cantidad de un producto
     */
    decreaseQuantity: async function(productId) {
        try {
            const item = this.cartItems.find(item => item.product_id === productId);
            if (item) {
                const newQuantity = Number(item.cantidad) - 1;
                if (newQuantity > 0) {
                    await window.API.updateCartItem(productId, newQuantity);
                } else {
                    await this.removeItem(productId);
                    return;
                }
                await this.renderCart();
                await this.updateCartCount();
                this.showMessage('Cantidad actualizada');
            }
        } catch (error) {
            console.error('❌ Error al disminuir cantidad:', error);
            this.showMessage('Error al actualizar cantidad', true);
        }
    },

    /**
     * Elimina un producto del carrito
     */
    removeItem: async function(productId) {
        try {
            await window.API.removeFromCart(productId);
            await this.renderCart();
            await this.updateCartCount();
            this.showMessage('Producto eliminado del carrito');
        } catch (error) {
            console.error('❌ Error al eliminar producto:', error);
            this.showMessage('Error al eliminar producto', true);
        }
    },

    /**
     * Vacía todo el carrito
     */
    clearCart: async function() {
        if (confirm('¿Estás seguro de que quieres vaciar el carrito?')) {
            try {
                await window.API.clearCart();
                await this.renderCart();
                await this.updateCartCount();
                this.showMessage('Carrito vaciado');
            } catch (error) {
                console.error('❌ Error al vaciar carrito:', error);
                this.showMessage('Error al vaciar carrito', true);
            }
        }
    },

    /**
     * Proceder al checkout
     */
    proceedToCheckout: function() {
        alert('¡Funcionalidad de checkout en desarrollo! En una aplicación real, aquí irías al proceso de pago.');
        // window.location.href = 'checkout.html';
    },

    /**
     * Muestra mensaje temporal
     */
    showMessage: function(message, isError = false) {
        const messageEl = document.createElement('div');
        messageEl.className = 'cart-message';
        messageEl.textContent = message;
        messageEl.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            background: ${isError ? '#e74c3c' : '#27ae60'};
            color: white;
            padding: 12px 20px;
            border-radius: 5px;
            z-index: 1000;
            animation: slideIn 0.3s ease;
            box-shadow: 0 2px 10px rgba(0,0,0,0.1);
        `;
        
        document.body.appendChild(messageEl);
        
        setTimeout(() => {
            messageEl.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => {
                if (messageEl.parentNode) {
                    messageEl.parentNode.removeChild(messageEl);
                }
            }, 300);
        }, 3000);
    }
};

// Hacer disponible globalmente
window.Cart = Cart;