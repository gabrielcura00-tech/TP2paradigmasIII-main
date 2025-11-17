CREATE DATABASE IF NOT EXISTS telas_bordados;
USE telas_bordados;

CREATE TABLE productos (
    id INT PRIMARY KEY AUTO_INCREMENT,
    nombre VARCHAR(255) NOT NULL,
    precio DECIMAL(10,2) NOT NULL,
    imagen VARCHAR(500) NOT NULL,
    descripcion TEXT,
    categoria VARCHAR(100),
    destacado BOOLEAN DEFAULT FALSE,
    rating DECIMAL(3,2) DEFAULT 0.00,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE carrito (
    id INT PRIMARY KEY AUTO_INCREMENT,
    session_id VARCHAR(255) NOT NULL,
    product_id INT NOT NULL,
    cantidad INT DEFAULT 1,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insertar tus 15 productos
INSERT INTO productos (nombre, precio, imagen, descripcion, categoria, destacado, rating) VALUES
('Cartera Floral Artesanal', 1899.00, '/images/products/cartera-floral.jpg', 'Hermosa cartera tejida a mano con diseños florales únicos', 'Carteras', TRUE, 4.8),
('Bolso Bohemio Bordado', 2499.00, '/images/products/bolso-bohemio.jpg', 'Bolso estilo bohemio con bordados tradicionales a mano', 'Bolsos', TRUE, 4.9),
('Mochila Moderna Artesanal', 2999.00, '/images/products/mochila-moderna.jpg', 'Mochila combinando técnicas tradicionales con diseño moderno', 'Mochilas', TRUE, 4.7),
('Set de Accesorios Bordados', 1299.00, '/images/products/set-accesorios.jpg', 'Set completo de monedero y neceser con bordados coordinados', 'Accesorios', FALSE, 4.6),
('Cartera Elegante de Noche', 1699.00, '/images/products/cartera-elegante.jpg', 'Cartera elegante perfecta para eventos nocturnos', 'Carteras', FALSE, 4.5),
('Bolso Playero Artesanal', 1599.00, '/images/products/bolso-playero.jpg', 'Bolso espacioso ideal para playa o paseos casuales', 'Bolsos', FALSE, 4.4),
('Mochila Vintage', 2199.00, '/images/products/mochila-vintage.jpg', 'Mochila estilo vintage con detalles retro', 'Mochilas', FALSE, 4.3),
('Neceser Bordado', 899.00, '/images/products/neceser-bordado.jpg', 'Neceser práctico con bordados artesanales', 'Accesorios', FALSE, 4.7),
('Cartera Mini Crochet', 1199.00, '/images/products/cartera-mini.jpg', 'Pequeña cartera de crochet perfecta para essentials', 'Carteras', FALSE, 4.2),
('Bolso Tote Grande', 2799.00, '/images/products/bolso-tote.jpg', 'Bolso tote espacioso para el día a día', 'Bolsos', FALSE, 4.6),
('Mochila Escolar Artesanal', 2399.00, '/images/products/mochila-escolar.jpg', 'Mochila resistente ideal para uso escolar', 'Mochilas', FALSE, 4.4),
('Monedero Bordado', 699.00, '/images/products/monedero-bordado.jpg', 'Monedero compacto con diseños bordados', 'Accesorios', FALSE, 4.8),
('Cartera Cruzada', 1999.00, '/images/products/cartera-cruzada.jpg', 'Cartera cruzada práctica y elegante', 'Carteras', FALSE, 4.5),
('Bolso Bandolera', 2299.00, '/images/products/bolso-bandolera.jpg', 'Bolso bandolera estilo urbano', 'Bolsos', FALSE, 4.3),
('Mochila Deportiva', 2599.00, '/images/products/mochila-deportiva.jpg', 'Mochila deportiva con múltiples compartimentos', 'Mochilas', FALSE, 4.6);