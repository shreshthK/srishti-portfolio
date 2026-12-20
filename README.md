# Srishti Rawat - Portfolio Website

A modern, responsive portfolio website showcasing professional experience, skills, and achievements. Built with React, TypeScript, and CSS.

## Studio

The homepage showcases Srishti’s implementation consulting work and independent AI projects. The illustrated desk hides three interactions. The postcard, toolbox and career timeline support keyboard and touch controls. Motion follows the visitor’s reduced-motion setting.

## 🛠️ Tech Stack

- **Frontend Framework**: React 18
- **Language**: TypeScript
- **Build Tool**: Vite
- **Styling**: CSS
- **Animations**: CSS transitions and keyframes
- **Icons**: React Icons
- **Linting**: ESLint
- **Deployment**: Docker + Nginx

## 📋 Prerequisites

- Node.js (v20 or higher recommended)
- npm or yarn
- Docker (optional, for containerized deployment)

## 🏃 Getting Started

### Installation

1. Clone the repository:
```bash
git clone https://github.com/shreshthK/srishti-portfolio.git
cd srishti-portfolio
```

2. Install dependencies:
```bash
npm ci
```

### Development

Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:5173` (or the port shown in the terminal).

### Building for Production

Build the application:
```bash
npm run build
```

The production-ready files will be generated in the `dist/` directory.

Preview the production build locally:
```bash
npm run preview
```

### Linting

Run ESLint to check for code quality issues:
```bash
npm run lint
```

## 🚀 AWS Deployment

This project includes a complete CI/CD pipeline for deploying to AWS EC2.

### Infrastructure Overview

- **Terraform**: Infrastructure as Code for AWS resources (VPC, EC2, ECR, IAM)
- **Ansible**: Configuration management for EC2 instance setup
- **GitHub Actions**: CI/CD pipelines for automated testing and deployment
- **AWS Services**: EC2, ECR, CloudWatch, Route 53

### Quick Start

See the full deployment guide: [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md)

```bash
# 1. Configure AWS credentials
aws configure

# 2. Deploy infrastructure
cd infrastructure/terraform
cp terraform.tfvars.example terraform.tfvars
# Edit terraform.tfvars with your values
terraform init && terraform apply

# 3. Configure EC2 with Ansible
cd ../ansible
ansible-playbook playbooks/setup.yml

# 4. Set GitHub Secrets and push to deploy
```

### Infrastructure Files

```
infrastructure/
├── terraform/          # AWS infrastructure as code
│   ├── main.tf         # Provider configuration
│   ├── vpc.tf          # VPC, subnets, internet gateway
│   ├── ec2.tf          # EC2 instance and Elastic IP
│   ├── ecr.tf          # Container registry
│   ├── iam.tf          # IAM roles and policies
│   └── cloudwatch.tf   # Monitoring and logging
├── ansible/            # Configuration management
│   ├── playbooks/      # Setup and deploy playbooks
│   └── roles/          # Docker, Nginx, CloudWatch roles
```

## 🐳 Docker Deployment

### Using Docker Compose (Recommended)

1. Build and start the containers:
```bash
docker-compose up -d
```

2. The application will be available at `http://localhost:80`

3. Stop the containers:
```bash
docker-compose down
```

### Using Dockerfile

1. Build the Docker image:
```bash
docker build -t srishti-portfolio .
```

2. Run the container:
```bash
docker run -d -p 80:80 srishti-portfolio
```

## Editing Studio

- `src/App.tsx` assembles the homepage.
- `src/data/portfolio-data.ts` contains contact links, projects, jobs, credentials, education and tools.
- `src/studio/Intro.tsx` and `Desk.tsx` render the header, introduction, illustration and projects.
- `src/studio/Sections.tsx` contains the career timeline, postcard, toolbox, notebook and footer.
- `src/index.css`, `src/studio/intro.css` and `src/studio/sections.css` style the portfolio.
- `src/studio/art/` contains the illustrations. See [artwork notes](docs/theme-artwork.md) for their prompts.
- `public/Srishti Rawat resume.pdf` is the downloadable résumé.

## 📝 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 📄 License

This project is private and proprietary.

## 👤 Author

**Srishti Rawat**
- LinkedIn: [srishti-rawat-29061996](https://linkedin.com/in/srishti-rawat-29061996)
- Email: srish.rwt29@gmail.com

---

Built with ❤️ using React and TypeScript
