CREATE DATABASE IF NOT EXISTS stockmanagementdb;
USE stockmanagementdb;

CREATE TABLE IF NOT EXISTS products (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    price DECIMAL(10, 2) NOT NULL,
    quantity INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS suppliers (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    contact_info TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS orders (
    id INT AUTO_INCREMENT PRIMARY KEY,
    product_id INT,
    supplier_id INT,
    order_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    quantity INT NOT NULL,
    FOREIGN KEY (product_id) REFERENCES products(id),
    FOREIGN KEY (supplier_id) REFERENCES suppliers(id)
);

CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    role VARCHAR(50) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- CREATE INDEX idx_product_name ON products(name);
-- CREATE INDEX idx_supplier_name ON suppliers(name);
-- CREATE INDEX idx_order_date ON orders(order_date);
-- CREATE INDEX idx_user_username ON users(username);
-- CREATE INDEX idx_user_role ON users(role);
-- CREATE INDEX idx_product_quantity ON products(quantity);
-- CREATE INDEX idx_order_quantity ON orders(quantity);  
-- CREATE INDEX idx_supplier_contact ON suppliers(contact_info);
-- CREATE INDEX idx_product_price ON products(price);
-- CREATE INDEX idx_order_product ON orders(product_id);
-- CREATE INDEX idx_order_supplier ON orders(supplier_id);