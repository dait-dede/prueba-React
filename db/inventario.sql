CREATE TABLE categorias (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(60) NOT NULL UNIQUE
) DEFAULT CHARSET = utf8mb4;

CREATE TABLE productos (
  id INT AUTO_INCREMENT PRIMARY KEY,
  sku VARCHAR(20) NOT NULL UNIQUE,
  nombre VARCHAR(120) NOT NULL,
  categoria_id INT NULL,
  precio DECIMAL(10, 2) NOT NULL,
  stock INT NOT NULL DEFAULT 0,
  FOREIGN KEY (categoria_id) REFERENCES categorias (id)
) DEFAULT CHARSET = utf8mb4;

INSERT INTO categorias (id, nombre) VALUES
  (1, 'Papelería'), (2, 'Electrónica'), (3, 'Limpieza');

INSERT INTO productos (id, sku, nombre, categoria_id, precio, stock) VALUES
  (1,  'ELE-001', 'Mouse inalámbrico',          2,  249.00,  40),
  (2,  'ELE-002', 'Teclado USB',                2,  319.50,   8),
  (3,  'ELE-003', 'Cable HDMI 2 m',             2,  129.90,  60),
  (4,  'ELE-004', 'Regulador de voltaje',       2,  899.00,  12),
  (5,  'LIM-001', 'Cloro 1 L',                  3,   28.50, 150),
  (6,  'LIM-002', 'Jabón para manos',           3,   42.00,  18),
  (7,  'LIM-003', 'Toallas de papel',           3,   89.90,  75),
  (8,  'PAP-001', 'Cuaderno profesional',       1,   45.50, 120),
  (9,  'PAP-002', 'Bolígrafo azul',             1,    6.50, 500),
  (10, 'PAP-003', 'Papel bond carta',           1,  112.00,  25),
  (11, 'PAP-004', 'Marcador negro',             1,   24.00,  90),
  (12, 'VAR-001', 'Extintor 4.5 kg',         NULL, 1250.00,   6),
  (13, 'VAR-002', 'Botiquín básico',         NULL,  480.00,   9);
