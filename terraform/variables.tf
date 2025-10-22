variable "aws_region" {
  description = "AWS region to deploy to"
  type        = string
  default     = "us-east-1"
}

variable "instance_type" {
  description = "EC2 instance type"
  type        = string
  default     = "t3.micro"
}

variable "key_name" {
  description = "Name of the SSH key pair to use for the EC2 instance"
  type        = string
}

variable "ssh_cidr_blocks" {
  description = "CIDR blocks allowed to SSH to the instance"
  type        = list(string)
  default     = ["0.0.0.0/0"] # WARNING: Restrict this in production!
}

variable "domain_name" {
  description = "Root domain name (e.g., shintysix.com). Leave empty to skip DNS configuration."
  type        = string
  default     = ""
}

variable "subdomain" {
  description = "Subdomain to use (e.g., 'cheese' for cheese.shintysix.com). Leave empty to use root domain."
  type        = string
  default     = ""
}
