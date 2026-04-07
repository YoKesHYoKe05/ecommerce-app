CREATE DATABASE IF NOT EXISTS ecommerce;
USE ecommerce;

CREATE TABLE IF NOT EXISTS products (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100),
    description TEXT,
    price INT
);

INSERT INTO products (name, description, price) VALUES
('Laptop', 'High-performance laptop with 16GB RAM and 512GB SSD storage.', 50000),
('Phone', 'Latest smartphone with advanced camera and fast charging.', 20000),
('Headphones', 'Wireless noise-cancelling headphones with premium sound quality.', 3000);