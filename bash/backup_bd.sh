#!/bin/bash
FECHA=$(date +%Y%m%d_%H%M%S)
docker exec miapp_db mariadb-dump -uroot -proot123 bd_ventas > "backup_${FECHA}.sql"
echo "Backup creado: backup_${FECHA}.sql"
