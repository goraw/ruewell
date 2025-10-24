resource "aws_ecr_repository" "repo" {
  count = var.create_ecr_repo ? 1 : 0
  name  = "${var.project}-api"
  image_scanning_configuration { scan_on_push = true }
  force_delete = true
  tags = { Name = "${var.project}-ecr" }
}
