CREATE DATABASE IF NOT EXISTS bd_ventas;
USE bd_ventas;

CREATE TABLE IF NOT EXISTS usuarios (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    apePaterno VARCHAR(100) NOT NULL,
    apeMaterno VARCHAR(100) NOT NULL,
    user VARCHAR(50) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    estado TINYINT(1) DEFAULT 1
);

INSERT INTO usuarios (nombre, apePaterno, apeMaterno, user, password, estado)
VALUES ('Juan', 'Perez', 'Lopez', 'jperez', '123456', 1);
