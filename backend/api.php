<?php
include 'database.php';

$method = $_SERVER['REQUEST_METHOD'];
$path = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);
$parts = explode('/', $path);
$endpoint = end($parts);

$db = new Database();
$connection = $db->getConnection();

// Manejar session_id
if (!isset($_COOKIE['cart_session'])) {
    $session_id = 'cart_' . uniqid() . '_' . time();
    setcookie('cart_session', $session_id, time() + (86400 * 30), "/");
} else {
    $session_id = $_COOKIE['cart_session'];
}

try {
    switch($endpoint) {
        case 'products':
            if ($method == 'GET') {
                // Obtener productos
                if (isset($_GET['featured']) && $_GET['featured'] == 'true') {
                    $query = "SELECT * FROM productos WHERE destacado = TRUE ORDER BY rating DESC";
                } else {
                    $query = "SELECT * FROM productos ORDER BY categoria, nombre";
                }
                
                $stmt = $connection->prepare($query);
                $stmt->execute();
                $products = $stmt->fetchAll(PDO::FETCH_ASSOC);
                
                echo json_encode([
                    'success' => true,
                    'data' => $products
                ]);
            }
            break;

        case 'cart':
            if ($method == 'GET') {
                // Obtener carrito
                $query = "SELECT c.id, c.product_id, c.cantidad, p.nombre, p.precio, p.imagen 
                         FROM carrito c 
                         JOIN productos p ON c.product_id = p.id 
                         WHERE c.session_id = :session_id 
                         ORDER BY c.created_at DESC";
                $stmt = $connection->prepare($query);
                $stmt->bindParam(':session_id', $session_id);
                $stmt->execute();
                $cartItems = $stmt->fetchAll(PDO::FETCH_ASSOC);
                
                echo json_encode([
                    'success' => true,
                    'data' => $cartItems
                ]);
            }
            elseif ($method == 'POST') {
                // Agregar al carrito
                $input = json_decode(file_get_contents('php://input'), true);
                
                if (!isset($input['product_id'])) {
                    throw new Exception('product_id es requerido');
                }
                
                // Verificar si el producto existe
                $productQuery = "SELECT id FROM productos WHERE id = :product_id";
                $productStmt = $connection->prepare($productQuery);
                $productStmt->bindParam(':product_id', $input['product_id']);
                $productStmt->execute();
                
                if ($productStmt->rowCount() == 0) {
                    throw new Exception('Producto no encontrado');
                }
                
                // Verificar si ya está en el carrito
                $checkQuery = "SELECT id, cantidad FROM carrito WHERE session_id = :session_id AND product_id = :product_id";
                $checkStmt = $connection->prepare($checkQuery);
                $checkStmt->bindParam(':session_id', $session_id);
                $checkStmt->bindParam(':product_id', $input['product_id']);
                $checkStmt->execute();
                
                if ($checkStmt->rowCount() > 0) {
                    $item = $checkStmt->fetch(PDO::FETCH_ASSOC);
                    $newQuantity = $item['cantidad'] + 1;
                    
                    $updateQuery = "UPDATE carrito SET cantidad = :quantity WHERE id = :id";
                    $updateStmt = $connection->prepare($updateQuery);
                    $updateStmt->bindParam(':quantity', $newQuantity);
                    $updateStmt->bindParam(':id', $item['id']);
                    $updateStmt->execute();
                } else {
                    $insertQuery = "INSERT INTO carrito (session_id, product_id, cantidad) VALUES (:session_id, :product_id, 1)";
                    $insertStmt = $connection->prepare($insertQuery);
                    $insertStmt->bindParam(':session_id', $session_id);
                    $insertStmt->bindParam(':product_id', $input['product_id']);
                    $insertStmt->execute();
                }
                
                echo json_encode([
                    'success' => true,
                    'message' => 'Producto agregado al carrito'
                ]);
            }
            break;

        case 'cart-item':
            if ($method == 'PUT') {
                // Actualizar cantidad
                $input = json_decode(file_get_contents('php://input'), true);
                
                if (!isset($input['product_id']) || !isset($input['quantity'])) {
                    throw new Exception('product_id y quantity son requeridos');
                }
                
                if ($input['quantity'] <= 0) {
                    // Eliminar item
                    $deleteQuery = "DELETE FROM carrito WHERE session_id = :session_id AND product_id = :product_id";
                    $deleteStmt = $connection->prepare($deleteQuery);
                    $deleteStmt->bindParam(':session_id', $session_id);
                    $deleteStmt->bindParam(':product_id', $input['product_id']);
                    $deleteStmt->execute();
                } else {
                    // Actualizar cantidad
                    $updateQuery = "UPDATE carrito SET cantidad = :quantity WHERE session_id = :session_id AND product_id = :product_id";
                    $updateStmt = $connection->prepare($updateQuery);
                    $updateStmt->bindParam(':quantity', $input['quantity']);
                    $updateStmt->bindParam(':session_id', $session_id);
                    $updateStmt->bindParam(':product_id', $input['product_id']);
                    $updateStmt->execute();
                }
                
                echo json_encode([
                    'success' => true,
                    'message' => 'Carrito actualizado'
                ]);
            }
            elseif ($method == 'DELETE') {
                // Eliminar item del carrito
                $product_id = $_GET['product_id'] ?? null;
                
                if (!$product_id) {
                    throw new Exception('product_id es requerido');
                }
                
                $deleteQuery = "DELETE FROM carrito WHERE session_id = :session_id AND product_id = :product_id";
                $deleteStmt = $connection->prepare($deleteQuery);
                $deleteStmt->bindParam(':session_id', $session_id);
                $deleteStmt->bindParam(':product_id', $product_id);
                $deleteStmt->execute();
                
                echo json_encode([
                    'success' => true,
                    'message' => 'Producto eliminado del carrito'
                ]);
            }
            break;

        case 'clear-cart':
            if ($method == 'POST') {
                // Vaciar carrito
                $deleteQuery = "DELETE FROM carrito WHERE session_id = :session_id";
                $deleteStmt = $connection->prepare($deleteQuery);
                $deleteStmt->bindParam(':session_id', $session_id);
                $deleteStmt->execute();
                
                echo json_encode([
                    'success' => true,
                    'message' => 'Carrito vaciado'
                ]);
            }
            break;

        default:
            http_response_code(404);
            echo json_encode([
                'success' => false,
                'error' => 'Endpoint no encontrado'
            ]);
            break;
    }
} catch (Exception $e) {
    http_response_code(400);
    echo json_encode([
        'success' => false,
        'error' => $e->getMessage()
    ]);
}
?>