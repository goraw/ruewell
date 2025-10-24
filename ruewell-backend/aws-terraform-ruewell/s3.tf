resource "random_string" "rand_id" { length = 6, upper = false, lower = true, number = true, special = false }

resource "aws_s3_bucket" "files" {
  count = var.create_s3_bucket ? 1 : 0
  bucket = var.s3_bucket_name != "" ? var.s3_bucket_name : "${var.project}-files-${random_string.rand_id.result}"
  force_destroy = true
  tags = { Name = "${var.project}-files" }
}
