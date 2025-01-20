#!/bin/bash

# Exit on any error
set -e

# Update system
apt-get update
apt-get upgrade -y

# Install required packages
apt-get install -y \
    ca-certificates \
    curl \
    gnupg \
    lsb-release \
    cron \
    logrotate

# Add Docker's official GPG key
install -m 0755 -d /etc/apt/keyrings
curl -fsSL https://download.docker.com/linux/ubuntu/gpg | gpg --dearmor -o /etc/apt/keyrings/docker.gpg
chmod a+r /etc/apt/keyrings/docker.gpg

# Add Docker repository
echo \
  "deb [arch="$(dpkg --print-architecture)" signed-by=/etc/apt/keyrings/docker.gpg] https://download.docker.com/linux/ubuntu \
  "$(. /etc/os-release && echo "$VERSION_CODENAME")" stable" | \
  tee /etc/apt/sources.list.d/docker.list > /dev/null

# Install Docker
apt-get update
apt-get install -y docker-ce docker-ce-cli containerd.io docker-buildx-plugin docker-compose-plugin

# Create application directory structure
mkdir -p ~/polyform/{nginx,certbot/www,certbot/conf}

# Setup SSL renewal cron job
echo "0 12 * * * /root/polyform/renew-ssl.sh >> /var/log/ssl-renewal.log 2>&1" | crontab -

# Setup log rotation
cat > /etc/logrotate.d/polyform << EOL
/var/log/ssl-renewal.log {
    weekly
    missingok
    rotate 52
    compress
    delaycompress
    notifempty
    create 644 root root
}
EOL

# Create log file
touch /var/log/ssl-renewal.log
chmod 644 /var/log/ssl-renewal.log

echo "Server setup completed successfully!"