#!/bin/sh

# Check if the certificate already exists
if [ ! -f /etc/letsencrypt/live/thepolyform.com/fullchain.pem ]; then
    # If not, obtain the SSL certificate
    certbot certonly --standalone -d thepolyform.com -d www.thepolyform.com --email asgardpavlov@gmail.com --agree-tos --non-interactive
fi

# Start Nginx
nginx -g 'daemon off;'