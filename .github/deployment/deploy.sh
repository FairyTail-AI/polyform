#!/bin/bash

# Exit on any error
set -e

# Create application directory
mkdir -p ~/polyform
mkdir -p ~/polyform/nginx
mkdir -p ~/polyform/certbot/conf
mkdir -p ~/polyform/certbot/www

# Copy renew-certs script
cp renew-certs.sh ~/polyform/certbot/renew-certs.sh
chmod +x ~/polyform/certbot/renew-certs.sh

# Set up cron job for certificate renewal
(crontab -l 2>/dev/null || echo "") | { cat; echo "0 12 * * * /home/$USER/polyform/certbot/renew-certs.sh >> /home/$USER/polyform/certbot/renew.log 2>&1"; } | crontab -

# Create .env file
echo "${ENV_FILE}" > ~/polyform/.env

# Create Nginx config
cat > ~/polyform/nginx/nginx.conf << EOL
$(cat nginx.conf)
EOL

# Create docker-compose.yml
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
    expose:
      - "8000"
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
    expose:
      - "3000"
    depends_on:
      - polyform-server
    networks:
      - shared_network

  nginx:
    image: nginx:latest
    container_name: nginx
    ports:
      - "80:80"
    volumes:
      - ./nginx/nginx.conf:/etc/nginx/nginx.conf:ro
    depends_on:
      - polyform-server
      - polyform-web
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