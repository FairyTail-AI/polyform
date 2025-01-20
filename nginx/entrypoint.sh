#!/bin/sh

# Obtain or renew the SSL certificate
certbot certonly --nginx -d thepolyform.com -d www.thepolyform.com --email asgardpavlov@gmail.com --agree-tos --non-interactive

# Start Nginx
nginx -g 'daemon off;'