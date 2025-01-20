#!/bin/bash

set -euo pipefail

# Set path variables
REPO_ROOT="/root/polyform"

# Function to log with timestamp
log() {
    echo "[$(date +'%Y-%m-%d %H:%M:%S')] $1"
}

# Create necessary directories
log "Creating directory structure..."
mkdir -p "${REPO_ROOT}"/{nginx,certbot/www}

# Set proper permissions on directories
log "Setting directory permissions..."
chown -R root:root "${REPO_ROOT}"
chmod 755 "${REPO_ROOT}"
chmod 755 "${REPO_ROOT}/nginx"
chmod 755 "${REPO_ROOT}/certbot"
chmod 755 "${REPO_ROOT}/certbot/www"

# Write environment file
log "Writing environment configuration..."
echo "${ENV_FILE}" > "${REPO_ROOT}/.env"

# Copy configuration files
log "Copying configuration files..."
rm -f "${REPO_ROOT}/docker-compose.yml"
cp "${REPO_ROOT}/docker-compose.prod.yml" "${REPO_ROOT}/docker-compose.yml"

# Change to app directory
cd "${REPO_ROOT}"

# Login to Docker Hub
log "Logging into Docker Hub..."
echo "${DOCKERHUB_TOKEN}" | docker login -u "${DOCKERHUB_USERNAME}" --password-stdin

# Create Docker volumes if they don't exist
log "Ensuring Docker volumes exist..."
docker volume create --name=polyform_ssl_certs
docker volume create --name=polyform_postgres_data

# Deploy services
log "Pulling latest images..."
docker compose pull

log "Starting services..."
docker compose up -d

# Verify deployment
log "Verifying deployment..."
sleep 10

if docker compose ps | grep -q "Exit"; then
    log "ERROR: Some containers have exited. Checking logs..."
    docker compose logs
    exit 1
fi

log "Cleaning up old images..."
docker system prune -af --volumes

log "Deployment completed successfully"