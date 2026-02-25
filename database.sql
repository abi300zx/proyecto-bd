CREATE DATABASE desarrollo_personal;

USE desarrollo_personal;

CREATE TABLE metas (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100),
    meta VARCHAR(200),
    fecha DATE
);
