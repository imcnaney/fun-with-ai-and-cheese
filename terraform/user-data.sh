#!/bin/bash
set -e

# Update system
dnf update -y

# Install nginx, certbot, fail2ban, and required tools
dnf install -y nginx python3-certbot-nginx fail2ban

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

# Configure security headers for nginx
cat > /etc/nginx/conf.d/security-headers.conf <<EOF
# Security Headers
add_header X-Frame-Options "SAMEORIGIN" always;
add_header X-Content-Type-Options "nosniff" always;
add_header X-XSS-Protection "1; mode=block" always;
add_header Strict-Transport-Security "max-age=31536000; includeSubDomains" always;
add_header Referrer-Policy "strict-origin-when-cross-origin" always;
add_header Permissions-Policy "geolocation=(), microphone=(), camera=()" always;

# Hide nginx version
server_tokens off;
EOF

# Reload nginx to apply security headers
systemctl reload nginx

# Configure SSH hardening (ensure key-only authentication)
sed -i 's/^#\?PasswordAuthentication.*/PasswordAuthentication no/' /etc/ssh/sshd_config
sed -i 's/^#\?PermitEmptyPasswords.*/PermitEmptyPasswords no/' /etc/ssh/sshd_config
systemctl restart sshd

# Configure fail2ban
cat > /etc/fail2ban/jail.local <<EOF
[DEFAULT]
# Ban hosts for 1 hour:
bantime = 3600

# A host is banned if it has generated "maxretry" during the last "findtime" seconds.
findtime = 600
maxretry = 5

# Destination email address for ban notifications
destemail = root@localhost
sender = fail2ban@localhost

# Email action (none, file, mail)
action = %(action_)s

[sshd]
enabled = true
port = ssh
logpath = /var/log/secure
maxretry = 3
bantime = 3600
findtime = 600
EOF

# Enable and start fail2ban
systemctl enable fail2ban
systemctl start fail2ban

echo "Server setup complete. HTTPS enabled with auto-renewal and security hardening applied."
