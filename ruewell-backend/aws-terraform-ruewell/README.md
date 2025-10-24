# RueWell AWS Terraform + CI/CD (ECS Fargate + RDS + ALB)

This repo is a **starter** to deploy the RueWell NestJS API to AWS:

- **VPC** (public/private subnets, NAT)
- **ECS Fargate** + **ALB**
- **RDS PostgreSQL**
- **Secrets Manager** (DATABASE_URL, JWT_SECRET)
- **ECR** for images
- **S3** for uploads (optional)
- **Route53** record (optional)
- **GitHub Actions** workflow to build, push, and deploy

> Cost note: NAT Gateway has hourly cost; fine for staging/prod, reconsider for tiny dev envs.

## Quick start

```bash
terraform init
terraform plan -out tf.plan \
  -var="project=ruewell" \
  -var="region=us-east-1" \
  -var="db_username=appuser" \
  -var="db_name=ruewell" \
  -var="container_image=<account>.dkr.ecr.<region>.amazonaws.com/ruewell-api:latest"

terraform apply tf.plan
```

### After apply
- Push the docker image (workflow does it on push to `main`).
- Set `certificate_arn`, `domain_name`, `hosted_zone_id` to enable HTTPS + DNS.
- Run DB migrations as a one-off task (see workflow job or manual command).

## GitHub Actions secrets & env
In your GitHub repo, set these under **Settings → Secrets and variables → Actions**:

- **AWS_ACCOUNT_ID**
- **AWS_REGION** (e.g., `us-east-1`)
- **ECR_REPO** (default `ruewell-api` if you use created ECR)
- **TF_VAR_db_username** (e.g., `appuser`)
- **TF_VAR_container_image** (e.g., `<acct>.dkr.ecr.<region>.amazonaws.com/ruewell-api:latest`)
- (Optional) **TF_VAR_domain_name**, **TF_VAR_hosted_zone_id**, **TF_VAR_certificate_arn**

OIDC is used for AWS auth; no long-lived keys needed.

## Migrations
The workflow includes a `migrate` job to run your SQL migrations (001/002) against RDS via an **ECS one-off task**.
