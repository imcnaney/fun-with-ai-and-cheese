output "instance_id" {
  description = "ID of the EC2 instance"
  value       = aws_instance.cheese_shop.id
}

output "public_ip" {
  description = "Public IP address of the server"
  value       = aws_eip.cheese_shop_eip.public_ip
}

output "public_dns" {
  description = "Public DNS name of the server"
  value       = aws_instance.cheese_shop.public_dns
}

output "website_url" {
  description = "URL to access the website (HTTPS if domain configured)"
  value       = var.domain_name != "" ? "https://${var.subdomain != "" ? "${var.subdomain}.${var.domain_name}" : var.domain_name}" : "http://${aws_eip.cheese_shop_eip.public_ip}"
}

output "domain_name" {
  description = "Full domain name for the website"
  value       = var.domain_name != "" ? (var.subdomain != "" ? "${var.subdomain}.${var.domain_name}" : var.domain_name) : null
}

output "route53_zone_id" {
  description = "Route53 hosted zone ID (if domain configured)"
  value       = var.domain_name != "" ? data.aws_route53_zone.main[0].zone_id : null
}
