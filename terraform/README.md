# Cheese Shop AWS Deployment

Simple Terraform configuration to deploy the Cheese Shop Vue application to a single EC2 instance with nginx.

## Prerequisites

1. **AWS Account** with appropriate permissions to create:
   - EC2 instances
   - Security groups
   - Elastic IPs

2. **AWS Credentials** configured locally:
   ```bash
   aws configure
   ```
   Or set environment variables:
   ```bash
   export AWS_ACCESS_KEY_ID="your-access-key"
   export AWS_SECRET_ACCESS_KEY="your-secret-key"
   ```

3. **SSH Key Pair** created in AWS EC2:
   - Go to EC2 Console → Key Pairs → Create Key Pair
   - Download the `.pem` file and save it securely
   - Set proper permissions: `chmod 400 ~/.ssh/your-key.pem`

4. **Terraform** installed (version >= 1.0):
   ```bash
   terraform version
   ```

5. **Node.js and npm** installed for building the app

## Configuration

Create a `terraform.tfvars` file in the `terraform/` directory.

You can copy the example file and customize it:
```bash
cd terraform
cp terraform.tfvars.example terraform.tfvars
# Edit terraform.tfvars with your settings
```

### Option 1: With Custom Domain and HTTPS (Recommended)

If you own a domain and it's hosted in Route53, you can enable automatic HTTPS with Let's Encrypt:

```hcl
aws_region = "us-east-1"
instance_type = "t3.micro"
key_name = "your-key-pair-name"  # Name of your AWS key pair (not the file path)
ssh_cidr_blocks = ["YOUR_IP/32"]  # Restrict SSH access to your IP only

# DNS Configuration (Route53)
# HTTPS is automatically configured with Let's Encrypt/Certbot
domain_name = "shintysix.com"  # Your root domain
subdomain = "cheese"            # Subdomain (creates cheese.shintysix.com)
```

### Option 2: Without Custom Domain (HTTP Only)

If you don't have a domain or want to use the IP address only:

```hcl
aws_region = "us-east-1"
instance_type = "t3.micro"
key_name = "your-key-pair-name"
ssh_cidr_blocks = ["YOUR_IP/32"]

# Leave domain settings empty to skip DNS and HTTPS
domain_name = ""
subdomain = ""
```

**Security Note:** Replace `YOUR_IP` with your actual IP address. You can find it by running:
```bash
curl ifconfig.me
```

**DNS Requirements:**
- Your domain must already have a Route53 hosted zone
- AWS credentials must have permissions for `route53:ListHostedZones` and `route53:ChangeResourceRecordSets`
- The hosted zone must be in the same AWS account

## Deployment Steps

### 1. Initialize Terraform

```bash
cd terraform
terraform init
```

This downloads the AWS provider and prepares Terraform.

### 2. Review the Plan

```bash
terraform plan
```

This shows what resources will be created. Review carefully before proceeding.

### 3. Deploy Infrastructure

```bash
terraform apply
```

Type `yes` when prompted. This creates:
- EC2 instance (Amazon Linux 2023)
- Security group (allows ports 22, 80, 443)
- Elastic IP (static public IP address)
- Nginx web server (configured via user-data script)
- Route53 DNS record (if domain configured)
- **If domain configured:**
  - Let's Encrypt SSL certificate (via Certbot)
  - Automatic HTTPS configuration
  - HTTP→HTTPS redirect
  - Auto-renewal systemd timer (90-day renewal)

The process takes about 5-7 minutes. The server needs extra time for:
1. Initial system updates and package installation
2. DNS propagation (30 second wait)
3. Let's Encrypt certificate issuance via Certbot

Terraform will output:
- Server's public IP address
- Domain name (if configured)
- Website URL (HTTPS if domain configured, otherwise HTTP)

### 4. Wait for Server Initialization

The server needs time to complete initialization:
- Install system updates and packages (nginx, certbot)
- Wait for DNS propagation
- Obtain Let's Encrypt certificate via Certbot
- Configure nginx for HTTPS

**Wait about 5-7 minutes** after `terraform apply` completes.

You can monitor the initialization progress:
```bash
# Check if user-data script is still running
ssh -i ~/.ssh/your-key.pem ec2-user@<SERVER_IP> "sudo tail -f /var/log/cloud-init-output.log"

# Verify nginx is running
ssh -i ~/.ssh/your-key.pem ec2-user@<SERVER_IP> "sudo systemctl status nginx"

# Check if certificate was obtained
ssh -i ~/.ssh/your-key.pem ec2-user@<SERVER_IP> "sudo certbot certificates"
```

### 5. Deploy the Application

From the project root directory:

```bash
./terraform/deploy.sh <SERVER_IP> ~/.ssh/your-key.pem
```

Replace:
- `<SERVER_IP>` with the IP from terraform output
- `~/.ssh/your-key.pem` with the path to your SSH key

The script will:
1. Build the Vue application (`npm run build`)
2. Create a compressed archive of the dist folder
3. Upload it to the server via SCP
4. Extract and deploy to `/var/www/html/`
5. Restart nginx

### 6. Access Your Application

Open your browser and visit:

**With Domain (HTTPS - Recommended):**
```
https://cheese.shintysix.com
```
HTTP requests are automatically redirected to HTTPS via nginx configuration.

**Without Domain (HTTP Only):**
```
http://<SERVER_IP>
```

The Cheese Shop application should be live!

**DNS Propagation Note:** DNS changes may take a few minutes to propagate. You can verify:
```bash
# Check DNS record
dig cheese.shintysix.com

# Test HTTPS certificate (Let's Encrypt)
curl -I https://cheese.shintysix.com

# Check certificate details and issuer
openssl s_client -connect cheese.shintysix.com:443 -servername cheese.shintysix.com < /dev/null | grep -A 2 "issuer"

# Check certificate expiration (Let's Encrypt certificates last 90 days)
echo | openssl s_client -connect cheese.shintysix.com:443 -servername cheese.shintysix.com 2>/dev/null | openssl x509 -noout -dates
```

## Terraform Outputs

After deployment, you can view outputs at any time:

```bash
cd terraform
terraform output
```

Available outputs:
- `instance_id` - EC2 instance ID
- `public_ip` - Public IP address (Elastic IP)
- `public_dns` - Public DNS name
- `website_url` - Direct URL to access the site (HTTPS if domain configured, otherwise HTTP)
- `domain_name` - Full domain name (e.g., cheese.shintysix.com)
- `route53_zone_id` - Route53 hosted zone ID (if domain configured)

## Updating the Application

To deploy code changes:

1. Make your changes to the Vue application
2. Run the deployment script again:
   ```bash
   ./terraform/deploy.sh <SERVER_IP> ~/.ssh/your-key.pem
   ```

The script will rebuild and redeploy the application. No need to run `terraform apply` again unless you're changing infrastructure.

## SSH Access

To connect to the server:

```bash
ssh -i ~/.ssh/your-key.pem ec2-user@<SERVER_IP>
```

Useful commands on the server:
```bash
# Check nginx status
sudo systemctl status nginx

# View nginx logs
sudo tail -f /var/log/nginx/error.log
sudo tail -f /var/log/nginx/access.log

# Restart nginx
sudo systemctl restart nginx

# View deployed files
ls -la /var/www/html/
```

## Troubleshooting

### Cannot Connect via HTTP

1. Verify security group allows port 80:
   ```bash
   terraform output
   ```
   Check the security group in AWS console.

2. Verify nginx is running:
   ```bash
   ssh -i ~/.ssh/your-key.pem ec2-user@<SERVER_IP>
   sudo systemctl status nginx
   ```

3. Check nginx configuration:
   ```bash
   ssh -i ~/.ssh/your-key.pem ec2-user@<SERVER_IP>
   sudo nginx -t
   ```

### Cannot SSH to Server

1. Verify your IP is in `ssh_cidr_blocks` in `terraform.tfvars`
2. Verify key permissions: `chmod 400 ~/.ssh/your-key.pem`
3. Verify using correct username: `ec2-user` (not `ubuntu` or `root`)

### Deployment Script Fails

1. Verify you can SSH to the server manually
2. Ensure you're running the script from the project root directory
3. Check that `npm run build` succeeds locally first

### DNS Not Resolving

1. Verify Route53 hosted zone exists:
   ```bash
   aws route53 list-hosted-zones | grep shintysix.com
   ```

2. Check DNS record was created:
   ```bash
   terraform output route53_zone_id
   aws route53 list-resource-record-sets --hosted-zone-id <ZONE_ID> | grep cheese
   ```

3. Test DNS resolution:
   ```bash
   dig cheese.shintysix.com
   nslookup cheese.shintysix.com
   ```

4. Wait for DNS propagation (can take 5-10 minutes)

5. Verify terraform has Route53 permissions:
   - `route53:ListHostedZones`
   - `route53:ChangeResourceRecordSets`

### HTTPS Certificate Issues

1. Check if Certbot successfully obtained certificate:
   ```bash
   ssh -i ~/.ssh/your-key.pem ec2-user@<SERVER_IP> "sudo certbot certificates"
   ```

2. View certificate installation logs:
   ```bash
   ssh -i ~/.ssh/your-key.pem ec2-user@<SERVER_IP> "sudo cat /var/log/letsencrypt/letsencrypt.log"
   ```

3. Verify cert renewal timer is active:
   ```bash
   ssh -i ~/.ssh/your-key.pem ec2-user@<SERVER_IP> "sudo systemctl status certbot-renew.timer"
   ```

4. Check nginx HTTPS configuration:
   ```bash
   ssh -i ~/.ssh/your-key.pem ec2-user@<SERVER_IP> "sudo cat /etc/nginx/conf.d/cheese-shop.conf"
   ```

5. Manually test certificate renewal (dry run):
   ```bash
   ssh -i ~/.ssh/your-key.pem ec2-user@<SERVER_IP> "sudo certbot renew --dry-run"
   ```

6. Common issues:
   - **DNS not propagated**: Wait longer (30-60 seconds) before Certbot runs
   - **Port 80 blocked**: Certbot needs port 80 for HTTP-01 challenge
   - **Rate limits**: Let's Encrypt has rate limits (5 certs per week per domain)
   - **Firewall issues**: Check security group allows port 80 and 443

7. Force certificate renewal (if needed):
   ```bash
   ssh -i ~/.ssh/your-key.pem ec2-user@<SERVER_IP> "sudo certbot renew --force-renewal"
   ```

## Cost Estimate

Approximate AWS costs (us-east-1 region):

**Single EC2 Instance with Let's Encrypt HTTPS:**
- **t3.micro instance**: ~$7.50/month (730 hours × $0.0104/hour)
- **Elastic IP**: Free while attached to running instance
- **Let's Encrypt certificate**: **FREE**
- **Data transfer**: First 100GB/month free, then $0.09/GB
- **Route53 hosted zone**: $0.50/month (if using custom domain)
- **Route53 queries**: First 1M queries/month free
- **Total**: ~$7.50-8.00/month

**Benefits of This Approach:**
- **Cost-effective**: No expensive load balancer (~$21/month savings vs ALB)
- **Free HTTPS**: Let's Encrypt certificates with automatic 90-day renewal
- **Simple**: Single EC2 instance, easy to maintain and troubleshoot
- **Secure**: Modern TLS encryption, browser trust indicators
- **SEO-friendly**: HTTPS improves search engine rankings
- **Production-ready**: Used by millions of websites worldwide

**What You Get:**
- Automatic HTTP→HTTPS redirect
- Auto-renewing SSL/TLS certificates (90-day validity, auto-renewed at 60 days)
- Modern nginx configuration with gzip compression
- SPA routing support for Vue.js
- Static asset caching

## Cleanup

To destroy all infrastructure and stop incurring costs:

```bash
cd terraform
terraform destroy
```

Type `yes` when prompted. This removes:
- EC2 instance
- Elastic IP
- Security group

**Warning:** This permanently deletes your server and all data on it. Make sure you have backups of any important data before destroying.

## Architecture

### With Domain and HTTPS (Recommended):

```
Internet
   |
   v
[Route53] cheese.shintysix.com
   |
   | (A record points to Elastic IP)
   v
[Elastic IP] 34.x.x.x (static public IP)
   |
   v
[Security Group]
   |-- Port 443 (HTTPS) ← Open to internet (0.0.0.0/0)
   |-- Port 80 (HTTP) ← Open to internet (0.0.0.0/0) - for Let's Encrypt & redirect
   |-- Port 22 (SSH) ← Restricted to your IP only
   |
   v
[EC2 Instance] (Amazon Linux 2023, t3.micro)
   |
   v
[Nginx] (web server)
   |-- HTTPS on port 443 → [Let's Encrypt Certificate] → Serve content
   |-- HTTP on port 80 → Redirect to HTTPS
   |
   v
[Certbot] (automatic certificate renewal every 90 days)
   |
   v
[Vue App] (static files in /var/www/html/)
```

**Key Components:**
- **Route53**: DNS A record pointing domain to Elastic IP
- **Let's Encrypt**: Free SSL/TLS certificate via Certbot
- **Certbot**: Automated certificate issuance and renewal
- **Nginx**: Web server with HTTPS termination and HTTP→HTTPS redirect
- **Systemd Timer**: Automatic certificate renewal (runs twice daily)

### Without Domain (HTTP Only):

```
Internet
   |
   v
[Elastic IP] 34.x.x.x (static public IP)
   |
   v
[Security Group]
   |-- Port 80 (HTTP) ← Open to internet (0.0.0.0/0)
   |-- Port 22 (SSH) ← Restricted to your IP only
   |
   v
[EC2 Instance] (Amazon Linux 2023, t3.micro)
   |
   v
[Nginx] (web server on port 80)
   |
   v
[Vue App] (static files in /var/www/html/)
```

## Security Considerations

1. **SSH Access**: Restrict SSH to your IP address only:
   ```hcl
   ssh_cidr_blocks = ["YOUR_IP/32"]
   ```
   Find your IP with: `curl ifconfig.me`

2. **HTTPS Encryption**:
   - **With domain**: Automatic HTTPS via Let's Encrypt/Certbot
   - **Without domain**: HTTP only (not recommended for production)
   - Modern TLS 1.2/1.3 encryption with strong cipher suites
   - HTTP Strict Transport Security (HSTS) can be enabled in nginx

3. **Firewall (Security Group)**:
   - **Port 443 (HTTPS)**: Open to internet for secure traffic
   - **Port 80 (HTTP)**: Open to internet for Let's Encrypt validation and HTTP→HTTPS redirect
   - **Port 22 (SSH)**: Restricted to your IP only (configurable)

4. **Certificate Management**:
   - Let's Encrypt certificates are automatically renewed every 90 days
   - Renewal attempts happen twice daily via systemd timer
   - Certificates are renewed at 60 days (30 days before expiration)
   - No manual intervention required

5. **System Updates**:
   - Amazon Linux 2023 receives automatic security updates
   - Kernel and package updates applied automatically
   - Reboot required for kernel updates (monitor with `needs-restarting`)

6. **Best Practices**:
   - Keep SSH key secure with `chmod 400`
   - Regularly monitor `/var/log/auth.log` for unauthorized access attempts
   - Consider using AWS Systems Manager Session Manager instead of direct SSH
   - Enable CloudWatch monitoring for security events

## Production Recommendations

This setup already includes HTTPS with Let's Encrypt. For production, consider:

1. **Backups**:
   - Enable EBS snapshots for the instance volume
   - Backup Let's Encrypt certificates: `/etc/letsencrypt/`
   - Consider AWS Backup for automated backup management

2. **Monitoring**:
   - Set up CloudWatch alarms for instance health, CPU, and disk usage
   - Monitor certificate expiration: `sudo certbot certificates`
   - Enable nginx access/error log monitoring
   - Track renewal failures: `/var/log/letsencrypt/letsencrypt.log`

3. **High Availability** (if needed):
   - Use Auto Scaling Group across multiple AZs
   - Consider upgrading to ALB if you need load balancing
   - Implement health checks and automatic recovery

4. **Performance**:
   - Add CloudFront CDN for better global performance and caching
   - Enable HTTP/2 in nginx (already supported)
   - Implement browser caching headers
   - Use gzip compression (already enabled)

5. **CI/CD**:
   - Automate deployments with GitHub Actions or AWS CodePipeline
   - Use the included `deploy.sh` script in your CI/CD pipeline
   - Implement blue-green or rolling deployments

6. **Security Enhancements**:
   - Add AWS WAF for protection against common web exploits
   - Enable fail2ban to block brute-force SSH attempts
   - Implement rate limiting in nginx
   - Add HSTS headers to nginx configuration
   - Consider AWS Systems Manager for secure server access

7. **Logging & Observability**:
   - Enable CloudWatch Logs for centralized logging
   - Ship nginx logs to CloudWatch or ELK stack
   - Monitor certificate renewal attempts
   - Set up alerting for deployment failures

## Support

For issues with:
- **Terraform**: Check [Terraform AWS Provider docs](https://registry.terraform.io/providers/hashicorp/aws/latest/docs)
- **Nginx**: Check logs at `/var/log/nginx/` on the server
- **Vue App**: Build locally first to verify: `npm run build && npm run preview`
