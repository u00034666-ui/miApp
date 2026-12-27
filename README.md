# miApp - Gestion de Usuarios

Entorno de desarrollo completo levantado con Docker Compose sobre Ubuntu Server (desarrollado via VS Code Remote SSH).

## Estructura del proyecto
- backend/: API REST en PHP 8.2 + Apache (CRUD en JSON).
- frontend/: Aplicacion web en React + Node 20 (Vite).
- db/: Script init.sql para la base de datos bd_ventas y tabla usuarios.
- bash/: 3 scripts de automatizacion (iniciar.sh, backup_bd.sh, estado_api.sh).
- docker-compose.yml: Orquestacion de los 3 servicios.

## Puertos
- Frontend (React): http://192.168.1.26:5173
- Backend (API PHP): http://192.168.1.26:8080/index.php
- Base de datos (MariaDB): 3309 (externo) / 3306 (interno)

## Scripts de automatizacion
- ./bash/iniciar.sh : Levanta todos los contenedores
- ./bash/estado_api.sh : Verifica el estado de la API REST
- ./bash/backup_bd.sh : Genera un respaldo SQL de bd_ventas
