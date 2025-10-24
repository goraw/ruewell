resource "random_password" "jwt" {
  length  = 40
  special = false
  override_characters = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789"
}

locals {
  jwt_secret_value = var.jwt_secret_override != "" ? var.jwt_secret_override : random_password.jwt.result
  db_url_value     = "postgresql://${var.db_username}:${random_password.db.result}@${aws_db_instance.postgres.address}:5432/${var.db_name}"
}

resource "aws_secretsmanager_secret" "jwt" { name = "${var.project}-jwt-secret" }
resource "aws_secretsmanager_secret_version" "jwt_v" {
  secret_id     = aws_secretsmanager_secret.jwt.id
  secret_string = jsonencode({ JWT_SECRET = local.jwt_secret_value })
}

resource "aws_secretsmanager_secret" "db_url" { name = "${var.project}-database-url" }
resource "aws_secretsmanager_secret_version" "dburl_v" {
  secret_id     = aws_secretsmanager_secret.db_url.id
  secret_string = jsonencode({ DATABASE_URL = local.db_url_value })
}
