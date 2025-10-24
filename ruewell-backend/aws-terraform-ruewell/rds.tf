resource "random_password" "db" { length = 20, special = false }

resource "aws_db_subnet_group" "dbsubnet" {
  name       = "${var.project}-dbsubnet"
  subnet_ids = values(aws_subnet.private)[*].id
  tags = { Name = "${var.project}-dbsubnet" }
}

resource "aws_db_instance" "postgres" {
  identifier              = "${var.project}-postgres"
  engine                  = "postgres"
  engine_version          = "15"
  instance_class          = var.db_instance_class
  allocated_storage       = var.db_allocated_storage
  db_name                 = var.db_name
  username                = var.db_username
  password                = random_password.db.result
  db_subnet_group_name    = aws_db_subnet_group.dbsubnet.name
  vpc_security_group_ids  = [aws_security_group.rds.id]
  multi_az                = var.db_multi_az
  backup_retention_period = var.db_backup_retention
  skip_final_snapshot     = true
  publicly_accessible     = false
  deletion_protection     = false
  apply_immediately       = true
  tags = { Name = "${var.project}-rds" }
}
