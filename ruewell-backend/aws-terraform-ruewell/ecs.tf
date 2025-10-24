resource "aws_ecs_cluster" "cluster" { name = "${var.project}-cluster" }

resource "aws_cloudwatch_log_group" "logs" {
  name              = "/ecs/${var.project}-api"
  retention_in_days = 30
}

data "aws_iam_policy_document" "task_assume_role" {
  statement { actions = ["sts:AssumeRole"], principals { type = "Service", identifiers = ["ecs-tasks.amazonaws.com"] } }
}

resource "aws_iam_role" "task_execution" {
  name               = "${var.project}-task-exec-role"
  assume_role_policy = data.aws_iam_policy_document.task_assume_role.json
}

resource "aws_iam_role_policy_attachment" "task_exec_attach1" {
  role       = aws_iam_role.task_execution.name
  policy_arn = "arn:aws:iam::aws:policy/service-role/AmazonECSTaskExecutionRolePolicy"
}

resource "aws_iam_role" "task_role" {
  name               = "${var.project}-task-role"
  assume_role_policy = data.aws_iam_policy_document.task_assume_role.json
}

data "aws_iam_policy_document" "task_inline" {
  statement {
    sid = "SecretsRead"
    actions = ["secretsmanager:GetSecretValue"]
    resources = [
      aws_secretsmanager_secret.jwt.arn,
      aws_secretsmanager_secret.db_url.arn
    ]
  }
}

resource "aws_iam_role_policy" "task_inline" {
  role   = aws_iam_role.task_role.id
  name   = "${var.project}-task-inline"
  policy = data.aws_iam_policy_document.task_inline.json
}

resource "aws_lb" "api_alb" {
  name               = "${var.project}-alb"
  load_balancer_type = "application"
  security_groups    = [aws_security_group.alb.id]
  subnets            = values(aws_subnet.public)[*].id
}

resource "aws_lb_target_group" "api_tg" {
  name        = "${var.project}-tg"
  port        = var.container_port
  protocol    = "HTTP"
  vpc_id      = aws_vpc.main.id
  target_type = "ip"
  health_check {
    path                = var.health_check_path
    healthy_threshold   = 2
    unhealthy_threshold = 3
    interval            = 30
    timeout             = 5
    matcher             = "200"
  }
}

resource "aws_lb_listener" "http" {
  load_balancer_arn = aws_lb.api_alb.arn
  port              = 80
  protocol          = "HTTP"

  dynamic "default_action" {
    for_each = var.certificate_arn != "" ? [1] : []
    content {
      type = "redirect"
      redirect { port = "443", protocol = "HTTPS", status_code = "HTTP_301" }
    }
  }

  dynamic "default_action" {
    for_each = var.certificate_arn == "" ? [1] : []
    content { type = "forward", target_group_arn = aws_lb_target_group.api_tg.arn }
  }
}

resource "aws_lb_listener" "https" {
  count             = var.certificate_arn != "" ? 1 : 0
  load_balancer_arn = aws_lb.api_alb.arn
  port              = 443
  protocol          = "HTTPS"
  ssl_policy        = "ELBSecurityPolicy-2016-08"
  certificate_arn   = var.certificate_arn
  default_action { type = "forward", target_group_arn = aws_lb_target_group.api_tg.arn }
}

resource "aws_ecs_task_definition" "api_task" {
  family                   = "${var.project}-api"
  requires_compatibilities = ["FARGATE"]
  network_mode             = "awsvpc"
  cpu                      = 512
  memory                   = 1024
  execution_role_arn       = aws_iam_role.task_execution.arn
  task_role_arn            = aws_iam_role.task_role.arn

  container_definitions = jsonencode([{
    name  = "api",
    image = var.container_image,
    essential = true,
    portMappings = [{ containerPort = var.container_port, protocol = "tcp" }],
    environment  = [
      { name = "PORT", value = tostring(var.container_port) },
      { name = "NODE_ENV", value = "production" }
    ],
    secrets = [
      { name = "JWT_SECRET",     valueFrom = aws_secretsmanager_secret.jwt.arn },
      { name = "DATABASE_URL",   valueFrom = aws_secretsmanager_secret.db_url.arn }
    ],
    logConfiguration = {
      logDriver = "awslogs",
      options = {
        awslogs-group         = aws_cloudwatch_log_group.logs.name,
        awslogs-region        = var.region,
        awslogs-stream-prefix = "ecs"
      }
    },
    healthCheck = {
      command     = ["CMD-SHELL", "wget -qO- http://localhost:${var.container_port}${var.health_check_path} || exit 1"],
      interval    = 30,
      retries     = 3,
      timeout     = 5,
      startPeriod = 20
    }
  }])
}

resource "aws_ecs_service" "api_service" {
  name            = "${var.project}-service"
  cluster         = aws_ecs_cluster.cluster.id
  task_definition = aws_ecs_task_definition.api_task.arn
  desired_count   = var.desired_count
  launch_type     = "FARGATE"

  network_configuration {
    subnets         = values(aws_subnet.private)[*].id
    security_groups = [aws_security_group.ecs_tasks.id]
    assign_public_ip = false
  }

  load_balancer {
    target_group_arn = aws_lb_target_group.api_tg.arn
    container_name   = "api"
    container_port   = var.container_port
  }

  lifecycle { ignore_changes = [task_definition] }
  depends_on = [aws_lb_listener.http]
}
