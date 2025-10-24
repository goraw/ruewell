variable "project" { type = string, default = "ruewell" }
variable "region"  { type = string, default = "us-east-1" }

variable "vpc_cidr" { type = string, default = "10.30.0.0/16" }
variable "public_subnet_cidrs" { type = list(string), default = ["10.30.1.0/24","10.30.2.0/24"] }
variable "private_subnet_cidrs" { type = list(string), default = ["10.30.11.0/24","10.30.12.0/24"] }

variable "db_name" { type = string, default = "ruewell" }
variable "db_username" { type = string }
variable "db_instance_class" { type = string, default = "db.t4g.micro" }
variable "db_allocated_storage" { type = number, default = 20 }
variable "db_multi_az" { type = bool, default = false }
variable "db_backup_retention" { type = number, default = 7 }

variable "container_image" { type = string }
variable "container_port" { type = number, default = 3000 }
variable "desired_count" { type = number, default = 2 }
variable "health_check_path" { type = string, default = "/health" }

variable "certificate_arn" { type = string, default = "" }
variable "domain_name" { type = string, default = "" }
variable "hosted_zone_id" { type = string, default = "" }

variable "create_s3_bucket" { type = bool, default = true }
variable "s3_bucket_name" { type = string, default = "" }

variable "jwt_secret_override" { type = string, default = "" }

variable "create_ecr_repo" { type = bool, default = true }
