# RueWell GitHub OIDC deploy role

## 1) Create OIDC provider (once per account)
```bash
aws iam create-open-id-connect-provider \
  --url https://token.actions.githubusercontent.com \
  --client-id-list sts.amazonaws.com \
  --thumbprint-list 6938fd4d98bab03faadb97b34396831e3780aea1
```

## 2) Create role with trust
```bash
AWS_ACCOUNT_ID=<your-account-id>
GITHUB_OWNER=<org-or-username>
GITHUB_REPO=<repo-name>
cat iam/github-oidc-role-trust.json | envsubst > /tmp/ruewell-trust.json

aws iam create-role \
  --role-name GitHubOIDCDeployRole \
  --assume-role-policy-document file:///tmp/ruewell-trust.json
```

## 3) Attach a policy
### Option A (bootstrap, then tighten)
```bash
aws iam put-role-policy \
  --role-name GitHubOIDCDeployRole \
  --policy-name RueWellAdminInline \
  --policy-document file://iam/policy-administrator.json
```
### Option B (scoped)
```bash
aws iam put-role-policy \
  --role-name GitHubOIDCDeployRole \
  --policy-name RueWellScopedInline \
  --policy-document file://iam/policy-scoped.json
```

## 4) GitHub Action secrets
- AWS_ACCOUNT_ID
- AWS_REGION
- ECR_REPO (optional, default ruewell-api)
- TF_VAR_db_username
```
