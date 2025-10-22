#!/bin/bash
set -e

echo "====================================="
echo "Cheese Shop Deployment Script"
echo "====================================="

# Check if we have the required arguments
if [ -z "$1" ]; then
    echo "Usage: ./deploy.sh <server-ip> [ssh-key-path]"
    echo "Example: ./deploy.sh 54.123.45.67 ~/.ssh/my-key.pem"
    exit 1
fi

SERVER_IP=$1
SSH_KEY=${2:-~/.ssh/id_rsa}

echo ""
echo "Server IP: $SERVER_IP"
echo "SSH Key: $SSH_KEY"
echo ""

# Build the Vue app
echo "[1/4] Building Vue application..."
cd "$(dirname "$0")/.."
npm run build

# Create deployment archive
echo "[2/4] Creating deployment archive..."
cd dist
tar -czf ../app.tar.gz *
cd ..

# Upload to server
echo "[3/4] Uploading to server..."
scp -i "$SSH_KEY" -o StrictHostKeyChecking=no app.tar.gz ec2-user@$SERVER_IP:/tmp/

# Deploy on server
echo "[4/4] Deploying on server..."
ssh -i "$SSH_KEY" -o StrictHostKeyChecking=no ec2-user@$SERVER_IP << 'ENDSSH'
    set -e

    # Stop nginx
    sudo systemctl stop nginx

    # Clear existing files
    sudo rm -rf /var/www/html/*

    # Extract new files
    cd /tmp
    sudo tar -xzf app.tar.gz -C /var/www/html/

    # Set permissions
    sudo chown -R nginx:nginx /var/www/html
    sudo chmod -R 755 /var/www/html

    # Start nginx
    sudo systemctl start nginx

    # Cleanup
    rm -f /tmp/app.tar.gz

    echo "Deployment complete!"
ENDSSH

# Cleanup local archive
rm -f app.tar.gz

echo ""
echo "====================================="
echo "Deployment successful!"
echo "Visit: http://$SERVER_IP"
echo "====================================="
