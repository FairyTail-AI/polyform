#!/bin/bash

# Exit on any error
set -e

# Set path variables
REPO_ROOT="/root/polyform"

# Create necessary directories and set permissions
mkdir -p ${REPO_ROOT}/nginx
mkdir -p ${REPO_ROOT}/certbot/www
mkdir -p ${REPO_ROOT}/certbot/conf

# Set proper permissions
chmod -R 755 ${REPO_ROOT}/nginx
chmod -R 755 ${REPO_ROOT}/certbot
chmod -R 755 ${REPO_ROOT}/certbot/www
chmod -R 755 ${REPO_ROOT}/certbot/conf
chown -R root:root ${REPO_ROOT}/certbot

# Write environment file
echo "${ENV_FILE}" > ${REPO_ROOT}/.env

# Copy configuration files
rm -f ${REPO_ROOT}/docker-compose.yml
cp ${REPO_ROOT}/docker-compose.prod.yml ${REPO_ROOT}/docker-compose.yml

# Change to app directory
cd ${REPO_ROOT}

# Login to Docker Hub
echo "${DOCKERHUB_TOKEN}" | docker login -u "${DOCKERHUB_USERNAME}" --password-stdin

# Deploy services
docker compose pull
docker compose up -d

echo "Deployment completed at $(date)"

# Clean up old images
docker system prune -af --volumes