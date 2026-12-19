# Automated Portfolio Deployment on AWS

![AWS](https://img.shields.io/badge/AWS-Cloud-FF9900?logo=amazonwebservices&logoColor=white) ![Terraform](https://img.shields.io/badge/Terraform-IaC-844FBA?logo=terraform) ![GitHub Actions](https://img.shields.io/badge/GitHub_Actions-CI%2FCD-2088FF?logo=githubactions&logoColor=white) ![React](https://img.shields.io/badge/React-Frontend-61DAFB?logo=react) ![Vite](https://img.shields.io/badge/Vite-Build-646CFF?logo=vite) ![Deployment](https://github.com/radspatidar/Portfolio/actions/workflows/deploy.yml/badge.svg)

A cloud-hosted React portfolio with an automated deployment pipeline using **AWS, Terraform, GitHub Actions and OpenID Connect (OIDC)**. The project demonstrates secure cloud infrastructure provisioning, continuous deployment and static website delivery without storing long-lived AWS access keys in GitHub.

**Live portfolio:** [View website](https://d2806lgi0ihlxv.cloudfront.net) · **CI/CD:** [Workflow runs](https://github.com/radspatidar/Portfolio/actions)


## Architecture

```mermaid
%%{init: {"theme": "base", "themeVariables": {"darkMode": true, "background": "#0f172a", "fontFamily": "Arial, sans-serif", "fontSize": "13px", "lineColor": "#94a3b8", "edgeLabelBackground": "#1e293b", "textColor": "#cbd5e1"}, "flowchart": {"curve": "linear", "nodeSpacing": 35, "rankSpacing": 45}}}%%

flowchart TB

    DEV["Developer"]
    GH["GitHub Repository"]

    DEV -->|Push to main| GH

    subgraph CI["CI/CD Pipeline · GitHub Actions"]
        direction LR
        BUILD["Build Application"]
        AUTH["OIDC Authentication"]
        TF["Terraform Deployment"]

        BUILD --> AUTH --> TF
    end

    GH --> BUILD

    subgraph AWS["AWS Cloud"]
        direction LR

        IAM["IAM / STS<br/>Temporary Credentials"]
        STATE[("S3 Remote State<br/>State & Locking")]
        S3[("Private S3 Bucket<br/>Website Assets")]
        CF["Amazon CloudFront<br/>Content Delivery"]

        CF -->|Origin Access Control| S3
    end

    AUTH -.-> IAM
    TF -.-> STATE
    TF --> S3
    TF --> CF

    USER["Website Visitors"]
    USER -->|HTTPS| CF

    %% Professional dark color palette
    classDef actor fill:#334155,stroke:#64748b,color:#e2e8f0
    classDef pipeline fill:#253449,stroke:#64748b,color:#e2e8f0
    classDef security fill:#35465c,stroke:#64748b,color:#e2e8f0
    classDef storage fill:#29384a,stroke:#64748b,color:#e2e8f0
    classDef delivery fill:#30475e,stroke:#64748b,color:#e2e8f0

    %% Component styling
    class DEV,GH,USER actor
    class BUILD,AUTH,TF pipeline
    class IAM security
    class STATE,S3 storage
    class CF delivery

    %% Infrastructure boundaries
    style CI fill:#1e293b,stroke:#475569,color:#cbd5e1
    style AWS fill:#1e293b,stroke:#475569,color:#cbd5e1

    %% Connection styling
    linkStyle default stroke:#94a3b8,stroke-width:1.5px
```


## Key Features

- Automated deployment on pushes to the `main` branch, with manual workflow execution also supported.
- Infrastructure as Code using Terraform and the AWS provider.
- Private Amazon S3 origin with public access blocked.
- CloudFront content delivery over HTTPS using Origin Access Control (OAC).
- GitHub OIDC federation with temporary AWS credentials and resource-scoped IAM permissions.
- Remote Terraform state in S3 with native lockfile-based state locking.
- Automated formatting checks, validation, planning and application of Terraform changes.
- CloudFront cache invalidation and HTTP deployment verification.
- Workflow concurrency controls to avoid overlapping deployments.

## Technology Stack

| Technology | Purpose |
|---|---|
| React, Vite | Portfolio frontend and production build |
| Amazon S3 | Private static asset storage and remote Terraform state |
| Amazon CloudFront | HTTPS content delivery and caching |
| AWS IAM and STS | Authorization and temporary credentials |
| Terraform | Infrastructure provisioning and asset deployment |
| GitHub Actions | CI/CD orchestration |
| OpenID Connect | Keyless AWS authentication |
| Git and GitHub | Version control and collaboration |

## Repository Structure

```text
Portfolio/
├── .github/
│   └── workflows/
│       └── deploy.yml
├── public/
├── src/
│   ├── main.jsx
│   └── style.css
├── terraform/
│   ├── backend.tf
│   ├── locals.tf
│   ├── main.tf
│   ├── outputs.tf
│   ├── provider.tf
│   ├── variables.tf
│   └── .terraform.lock.hcl
├── .gitignore
├── index.html
├── package.json
├── package-lock.json
└── README.md
```

Generated build files (`dist/`), dependencies, local Terraform state and local variable files should not be committed.

## CI/CD Workflow

The deployment workflow is defined in `.github/workflows/deploy.yml`.

| Stage | Operation |
|---|---|
| Checkout | Retrieve repository source code |
| Setup Node.js | Configure the Node.js runtime |
| Install | Install locked dependencies with `npm ci` |
| Build | Generate production assets with `npm run build` |
| Verify build | Confirm that `dist/index.html` exists |
| Authenticate | Assume an AWS IAM role through GitHub OIDC |
| Verify identity | Confirm AWS identity using STS |
| Setup Terraform | Install the configured Terraform version |
| Initialize | Connect to the remote S3 backend |
| Format and validate | Enforce formatting and validate configuration |
| Plan | Generate a saved Terraform execution plan |
| Apply | Apply the saved plan and deploy assets |
| Invalidate | Clear CloudFront cached content and wait for completion |
| Verify | Check the deployed website using an HTTP request |

## Security Design

- **Keyless authentication:** GitHub Actions exchanges an OIDC token for temporary AWS credentials through AWS STS.
- **Restricted trust:** The deployment role trusts the configured repository and `main` branch using the exact GitHub OIDC subject and the `sts.amazonaws.com` audience.
- **Least privilege:** IAM permissions are scoped to the deployment resources wherever supported.
- **Private origin:** S3 objects are delivered through CloudFront OAC rather than a public S3 website endpoint.
- **State protection:** Terraform uses a separate S3 backend and native state locking to prevent concurrent state writes. Access to state is restricted because it can contain sensitive information.
- **Transport security:** Website visitors connect to CloudFront over HTTPS.

## Getting Started

### Prerequisites

- Git
- Node.js 22 and npm
- Terraform (use the version configured for the workflow)
- AWS CLI with authorized credentials for local infrastructure operations
- An AWS account and a GitHub repository

### Run locally

```bash
git clone https://github.com/radspatidar/Portfolio.git
cd Portfolio
npm ci
npm run dev
```

Create a production build:

```bash
npm run build
```

### Configure your own AWS deployment

1. Provision a dedicated S3 backend bucket before initializing Terraform. Restrict access and enable versioning for state recovery.
2. Adapt `terraform/backend.tf` to your own backend bucket, state key and AWS region. Enable `use_lockfile = true` with a compatible Terraform version.
3. Configure the GitHub OIDC identity provider in IAM with audience `sts.amazonaws.com`.
4. Create a deployment role whose trust policy matches your repository's actual OIDC subject and branch. Attach the required resource-scoped permissions for Terraform, S3, CloudFront and backend locking.
5. Configure the Terraform input values for your environment. Do not reuse another deployment's bucket name or state key.
6. Build the frontend before planning infrastructure changes because Terraform deploys the generated assets.

> The existing configuration targets an already provisioned environment. A new deployment may require additional bootstrap or resource-creation permissions. Review all resource names, backend settings and IAM policies before running Terraform.

### GitHub Actions variables

Under **Settings → Secrets and variables → Actions → Variables**, configure:

| Variable | Description |
|---|---|
| `AWS_ROLE_ARN` | ARN of your GitHub Actions deployment role |
| `AWS_REGION` | AWS deployment region |
| `PORTFOLIO_BUCKET_NAME` | Bucket name input matching your Terraform configuration |
| `PROJECT_NAME` | Project naming prefix matching your Terraform configuration |
| `TERRAFORM_VERSION` | Terraform version used by the workflow |

The workflow requires `contents: read` and `id-token: write` permissions. No long-lived AWS access key secrets are required for OIDC authentication.

### Validate and plan locally

```bash
terraform -chdir=terraform init
terraform -chdir=terraform fmt -check -recursive
terraform -chdir=terraform validate
terraform -chdir=terraform plan -out=tfplan
```

Review the plan for unintended replacements, deletions or cost increases before applying. To apply an approved local plan:

```bash
terraform -chdir=terraform apply tfplan
```

Avoid running local apply while the GitHub Actions deployment is active. The existing workflow automatically applies changes on `main`; use a separate test environment when experimenting with infrastructure.

## Troubleshooting and Lessons Learned

| Issue | Resolution |
|---|---|
| OIDC role assumption denied | Inspected token claims and updated the IAM trust policy to match the immutable repository subject, including owner and repository IDs. |
| Terraform formatting check failed | Ran `terraform fmt -recursive` and committed the formatted configuration. |
| CloudFront update returned HTTP 403 | Added resource-scoped permissions for `UpdateOriginAccessControl` and `UpdateCachePolicy`. |
| Git push could not resolve GitHub | Identified a local DNS resolution failure; this is separate from the cloud deployment pipeline. |

These troubleshooting experiences demonstrate practical understanding of cloud authentication, IAM authorization, CI/CD quality gates and infrastructure lifecycle management.

## Cost Management

This architecture uses managed AWS services and does not require a continuously running EC2 instance. AWS charges may still apply for storage, requests, data transfer, cache invalidations and other usage. Monitor AWS Billing and configure budget alerts; free-tier eligibility and credits depend on the account and current AWS terms.

## Author

**Radhika Patidar** — Computer Science and Engineering student interested in DevOps, Cloud Engineering and infrastructure automation.

[GitHub](https://github.com/radspatidar) · [LinkedIn](https://www.linkedin.com/in/radhika-patidar-140808296/) · [Portfolio](https://d2806lgi0ihlxv.cloudfront.net)
