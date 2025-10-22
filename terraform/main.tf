terraform {
  required_version = ">= 1.0"

  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = "~> 5.0"
    }
  }
}

provider "aws" {
  region = var.aws_region
}

# Get the latest Amazon Linux 2023 AMI
data "aws_ami" "amazon_linux_2023" {
  most_recent = true
  owners      = ["amazon"]

  filter {
    name   = "name"
    values = ["al2023-ami-*-x86_64"]
  }

  filter {
    name   = "virtualization-type"
    values = ["hvm"]
  }
}

# Security group for the EC2 instance
resource "aws_security_group" "cheese_shop_sg" {
  name        = "cheese-shop-sg"
  description = "Security group for cheese shop web server"

  # HTTP
  ingress {
    from_port   = 80
    to_port     = 80
    protocol    = "tcp"
    cidr_blocks = ["0.0.0.0/0"]
    description = "HTTP access"
  }

  # HTTPS
  ingress {
    from_port   = 443
    to_port     = 443
    protocol    = "tcp"
    cidr_blocks = ["0.0.0.0/0"]
    description = "HTTPS access"
  }

  # SSH
  ingress {
    from_port   = 22
    to_port     = 22
    protocol    = "tcp"
    cidr_blocks = var.ssh_cidr_blocks
    description = "SSH access"
  }

  # All outbound traffic
  egress {
    from_port   = 0
    to_port     = 0
    protocol    = "-1"
    cidr_blocks = ["0.0.0.0/0"]
    description = "All outbound traffic"
  }

  tags = {
    Name = "cheese-shop-sg"
  }
}

# EC2 instance
resource "aws_instance" "cheese_shop" {
  ami           = data.aws_ami.amazon_linux_2023.id
  instance_type = var.instance_type
  key_name      = var.key_name

  vpc_security_group_ids = [aws_security_group.cheese_shop_sg.id]

  user_data = templatefile("${path.module}/user-data.sh", {
    app_name    = "cheese-shop"
    domain_name = var.subdomain != "" ? "${var.subdomain}.${var.domain_name}" : var.domain_name
  })

  tags = {
    Name = "cheese-shop-server"
  }

  root_block_device {
    volume_size = 30
    volume_type = "gp3"
  }
}

# Elastic IP for static public IP
resource "aws_eip" "cheese_shop_eip" {
  instance = aws_instance.cheese_shop.id
  domain   = "vpc"

  tags = {
    Name = "cheese-shop-eip"
  }
}

# Look up the existing Route53 hosted zone
data "aws_route53_zone" "main" {
  count = var.domain_name != "" ? 1 : 0
  name  = var.domain_name
}

# Create A record pointing to the Elastic IP
resource "aws_route53_record" "cheese_shop" {
  count   = var.domain_name != "" ? 1 : 0
  zone_id = data.aws_route53_zone.main[0].zone_id
  name    = var.subdomain != "" ? "${var.subdomain}.${var.domain_name}" : var.domain_name
  type    = "A"
  ttl     = 300
  records = [aws_eip.cheese_shop_eip.public_ip]
}
