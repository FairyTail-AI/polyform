#!/bin/bash

# Exit on any error
set -e

# Set path variables
REPO_ROOT="/root/polyform"
mkdir -p ${REPO_ROOT}/{nginx,certbot/www,certbot/conf,certbot/conf/live/thepolyform.com}

# Write environment file
echo "${ENV_FILE}" > ${REPO_ROOT}/.env

# Copy configuration files
rm -f ${REPO_ROOT}/docker-compose.yml
cp ${REPO_ROOT}/docker-compose.prod.yml ${REPO_ROOT}/docker-compose.yml

# Change to app directory
cd ${REPO_ROOT}

# Login to Docker Hub
echo "${DOCKERHUB_TOKEN}" | docker login -u "${DOCKERHUB_USERNAME}" --password-stdin

# Initial SSL certificate setup (only if certs don't exist)
if [ ! -d "./certbot/conf/live/thepolyform.com" ]; then
    # Start nginx without SSL first
    docker compose up -d nginx

    # Wait for nginx to start
    sleep 5

    # Get the certificate
    docker compose run --rm certbot certonly \
        --webroot \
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

echo "Deployment completed successfully at $(date)"