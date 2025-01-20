#!/bin/bash

# Exit on any error
set -e

# Create required directories
mkdir -p ~/polyform/{nginx,certbot/www,certbot/conf}

# Write environment file
echo "${ENV_FILE}" > ~/polyform/.env

# Copy configuration files
cp docker-compose.prod.yml ~/polyform/docker-compose.yml
cp nginx/nginx.conf ~/polyform/nginx/

# Change to app directory
cd ~/polyform

# Login to Docker Hub
echo "${DOCKERHUB_TOKEN}" | docker login -u "${DOCKERHUB_USERNAME}" --password-stdin

# Initial SSL certificate setup (only if certs don't exist)
if [ ! -d "./certbot/conf/live/thepolyform.com" ]; then
    docker compose run --rm certbot certonly --webroot \
        --webroot-path /var/www/certbot \
        --email admin@thepolyform.com \
        --agree-tos \
        --no-eff-email \
        -d thepolyform.com
fi

# Pull latest images and deploy
docker compose pull
docker compose up -d --remove-orphans

# Clean up old images
docker system prune -af --volumes