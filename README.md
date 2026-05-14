# ShieldBox — AI Cybersecurity for SMBs

Autonomous, AI-driven cybersecurity platform that unifies endpoint, identity, cloud, and network protection into a single dashboard. Deploys in minutes with no security staff required.

## Features

- **Threat Radar** — Real-time threat detection and AI-powered analysis
- **Encrypted Vault** — Military-grade secret and credential storage
- **Breach Alert** — Instant breach notifications with remediation steps
- **Access Fortress** — Identity and access policy management
- **Compliance Grid** — SOC2, GDPR, HIPAA, PCI-DSS, ISO 27001, NIST tracking
- **AI Intelligence** — Claude-powered threat analysis and security insights

## Tech Stack

- **Backend:** Node.js, Express, Prisma ORM, PostgreSQL
- **Frontend:** React, Vite, Tailwind CSS, Framer Motion
- **AI:** Anthropic Claude (claude-sonnet-4-6)
- **Design:** Holographic Foil mood with 3D hero scene

## Quick Start (Docker)

1. Clone the repository
2. Create your .env file: cp .env.example .env
3. Edit .env with your secrets (JWT_SECRET, ANTHROPIC_API_KEY, etc.)
4. Build and run: docker compose up --build

The app will be available at http://localhost:3001

## Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| POSTGRES_USER | PostgreSQL username | Yes |
| POSTGRES_PASSWORD | PostgreSQL password | Yes |
| POSTGRES_DB | PostgreSQL database name | Yes |
| DATABASE_URL | Full Postgres connection string | Yes |
| JWT_SECRET | Secret for JWT token signing | Yes |
| ANTHROPIC_API_KEY | Anthropic API key for AI features | Optional |
| NODE_ENV | Environment (development/production) | Yes |
| PORT | Server port (default: 3001) | No |

## Development

Backend: cd backend, npm install, npx prisma generate, npx prisma migrate dev, npm run dev

Frontend (separate terminal): cd frontend, npm install, npm run dev

## API Endpoints

- POST /api/auth/register — Register
- POST /api/auth/login — Login
- GET /api/auth/me — Current user
- GET/POST/PUT/DELETE /api/threats — Threat CRUD
- GET/POST/PUT/DELETE /api/vault — Vault CRUD
- GET/POST/PUT/DELETE /api/breaches — Breach CRUD
- GET/POST/PUT/DELETE /api/access-policies — Access Policy CRUD
- GET/POST/PUT/DELETE /api/compliance — Compliance CRUD
- POST /api/ai/analyze-threat — AI threat analysis
- POST /api/ai/security-insights — AI security insights
- GET /api/health — Health check