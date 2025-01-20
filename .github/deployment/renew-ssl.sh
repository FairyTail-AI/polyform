#!/bin/bash

# Navigate to application directory
cd ~/polyform

# Renew the certificate
docker compose run --rm certbot renew

# Reload nginx to apply new certificates
docker compose exec nginx nginx -s reload

# Log the renewal
echo "SSL renewal attempted on $(date)" >> /var/log/ssl-renewal.log