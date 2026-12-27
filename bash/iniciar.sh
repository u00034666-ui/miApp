#!/bin/bash
echo "Levantando contenedores de miApp..."
docker compose up -d --build
docker ps
