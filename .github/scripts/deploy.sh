#!/bin/bash

# Exit on any error
set -e

# Create application directory if it doesn't exist
mkdir -p ~/polyform

# Create .env file from the environment variable passed from GitHub Actions
echo "${ENV_FILE}" > ~/polyform/.env

# Create docker-compose.yml using your existing template
cat > ~/polyform/docker-compose.yml << 'EOL'
version: '3.8'

services:
  postgres:
    networks:
      - shared_network
    env_file:
      - .env
    image: postgres:16
    volumes:
      - postgres_data:/var/lib/postgresql/data
    environment:
      POSTGRES_DB: '${DB_NAME}'
      POSTGRES_USER: '${DB_USER}'
      POSTGRES_PASSWORD: '${DB_PASS}'
    ports:
      - "5432:5432"
    healthcheck:
      test: [ 'CMD-SHELL', 'pg_isready -U polyform' ]
      interval: 2s
      timeout: 2s
      retries: 15

  polyform-server:
    env_file:
      - .env
    container_name: polyform-server
    image: ${DOCKERHUB_USERNAME}/polyform-server:${GITHUB_SHA}
    ports:
      - "8000:8000"
    depends_on:
      postgres:
        condition: service_healthy
    networks:
      - shared_network

  polyform-web:
    env_file:
      - .env
    container_name: polyform-web
    image: ${DOCKERHUB_USERNAME}/polyform-web:${GITHUB_SHA}
    ports:
      - "3000:3000"
    depends_on:
      - polyform-server
    networks:
      - shared_network

volumes:
  postgres_data:

networks:
  shared_network: {}
EOL

# Deploy
cd ~/polyform
docker login -u ${DOCKERHUB_USERNAME} -p ${DOCKERHUB_TOKEN}
docker-compose pull
docker-compose up -d --remove-orphans

# Cleanup
docker system prune -af