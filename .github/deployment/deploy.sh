#!/bin/bash

# Exit on any error
set -e

# Set path variables
REPO_ROOT="/root/polyform"

# Create necessary directories
mkdir -p ${REPO_ROOT}/nginx
mkdir -p ${REPO_ROOT}/certbot/conf
mkdir -p ${REPO_ROOT}/certbot/www

# Write environment file
echo "${ENV_FILE}" > ${REPO_ROOT}/.env

# Change to app directory
cd ${REPO_ROOT}

# Login to Docker Hub
echo "${DOCKERHUB_TOKEN}" | docker login -u "${DOCKERHUB_USERNAME}" --password-stdin

# Pull latest images and deploy
docker compose pull
docker compose up -d --remove-orphans

# Run init-letsencrypt.sh if SSL certificates don't exist
if [ ! -d "/root/polyform/certbot/conf/live/thepolyform.com" ]; then
    chmod +x /root/polyform/init-letsencrypt.sh
    /root/polyform/init-letsencrypt.sh
fi

# Clean up old images
docker system prune -af --volumes

echo "Deployment completed successfully at $(date)"