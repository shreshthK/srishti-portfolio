# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

A personal portfolio website for Srishti Rawat, built with React, TypeScript, Vite, and CSS. Deployed to AWS EC2 via Docker.

## Commands

```bash
npm run dev       # Start dev server at localhost:5173
npm run build     # Production build (runs tsc -b && vite build)
npm run lint      # Run ESLint
npm run preview   # Preview production build locally

# Type checking only (no emit)
npx tsc --noEmit

# Docker
docker-compose up -d     # Run locally on port 80
docker build -t srishti-portfolio .
```

## Architecture

- `src/App.tsx` assembles the Studio homepage.
- `src/studio/Intro.tsx` renders navigation, the hero and projects. `Desk.tsx` handles the hidden interactions.
- `src/studio/Sections.tsx` renders experience, about, tools, certifications, education and contact.
- `src/data/portfolio-data.ts` holds links, work history, tools and credentials.
- `src/index.css` sets shared styles. `src/studio/intro.css` and `src/studio/sections.css` handle responsive layouts and motion.
- `src/studio/art/` contains illustrations and `public/` contains the favicon and downloadable résumé.

## Deployment

### CI Pipeline (GitHub Actions)
Triggered on push/PR to main (excludes docs/infrastructure changes):
1. Lint + TypeScript check
2. Build application
3. Test Docker build (includes health check at `/health`)

### CD Pipeline
Triggered on push to main (app code changes) or manual dispatch:
1. Build and push Docker image to AWS ECR
2. Deploy to EC2 via AWS SSM (no SSH keys needed)
3. Health check verification

### Infrastructure
- `infrastructure/terraform/` - AWS resources (VPC, EC2, ECR, IAM, CloudWatch)
- `infrastructure/ansible/` - EC2 configuration (Docker, Nginx, CloudWatch agent)
- See `docs/DEPLOYMENT.md` for full deployment guide
