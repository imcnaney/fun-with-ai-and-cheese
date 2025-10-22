#!/bin/bash
set -e

# Update system
dnf update -y

# Install nginx, certbot, and required tools
dnf install -y nginx python3-certbot-nginx

# Create web root directory
mkdir -p /var/www/html

# Initial nginx config (HTTP only for Certbot validation)
cat > /etc/nginx/conf.d/${app_name}.conf <<EOF
server {
    listen 80;
    server_name ${domain_name};
    root /var/www/html;
    index index.html;

    # Enable gzip compression
    gzip on;
    gzip_types text/plain text/css application/json application/javascript text/xml application/xml application/xml+rss text/javascript;

    # Handle Vue router (SPA)
    location / {
        try_files \$uri \$uri/ /index.html;
    }

    # Cache static assets
    location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg|woff|woff2|ttf|eot)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }
}
EOF

# Remove default nginx config
rm -f /etc/nginx/conf.d/default.conf

# Start and enable nginx
systemctl enable nginx
systemctl start nginx

# Set permissions
chown -R nginx:nginx /var/www/html
chmod -R 755 /var/www/html

# Wait for DNS to propagate and obtain SSL certificate
if [ -n "${domain_name}" ]; then
    echo "Waiting 30 seconds for DNS propagation..."
    sleep 30

    # Obtain SSL certificate with Certbot
    certbot --nginx \
        --non-interactive \
        --agree-tos \
        --register-unsafely-without-email \
        --domains ${domain_name} \
        --redirect

    # Certbot automatically configures nginx for HTTPS and sets up renewal
    echo "SSL certificate obtained and configured successfully"

    # Enable and start certbot renewal timer
    systemctl enable certbot-renew.timer
    systemctl start certbot-renew.timer
fi

echo "Server setup complete. HTTPS enabled with auto-renewal."
