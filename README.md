# GenAI-Powered Marketplace for Local Artisans (MVP)

This repository contains a hackathon-ready MVP with:
- `web/`: Next.js app (TypeScript) to onboard artisans, upload product details, and trigger AI generations.
- `api/`: Express API (TypeScript) with stubbed AI endpoints, ready to connect to Vertex AI (Gemini, Imagen) on GCP.

The initial setup is fully runnable locally without GCP keys (uses stubbed responses). You can later enable Vertex AI by setting environment variables and uncommenting client code.

## Prerequisites
- Node.js 18+
- PNPM (recommended) or npm/yarn

## Quick Start

### 1) Install dependencies
```
# At repo root
cd web && pnpm install && cd ..
cd api && pnpm install && cd ..
```

### 2) Configure environment
- Copy examples and fill values as needed.
```
# Frontend
cp web/.env.local.example web/.env.local

# Backend
cp api/.env.example api/.env
```

For local-only run, the defaults work (API stubs don’t require keys).

### 3) Run locally (two terminals)
```
# Terminal A
cd api
pnpm dev

# Terminal B
cd web
pnpm dev
```
- Web: http://localhost:3000
- API: http://localhost:8080

### 4) Try it
- Open the web app and use the dashboard actions to generate a story or product copy.
- With stubs enabled, you’ll receive placeholder AI outputs.

## Project Structure
```
.
├─ web/                # Next.js app (TypeScript)
│  ├─ app/
│  ├─ lib/
│  ├─ package.json
│  └─ ...
└─ api/                # Express API (TypeScript)
   ├─ src/
   ├─ package.json
   └─ ...
```

## Upgrading to Vertex AI (later)
1. Create a GCP project and enable: Vertex AI API, Cloud Run, Firestore, Cloud Storage (optional for MVP), Cloud Translation.
2. Create a service account with `Vertex AI User` and required roles.
3. On backend (`api`), set environment variables in `.env` (`PROJECT_ID`, `LOCATION`).
4. Uncomment or add the Vertex client code in `api/src/index.ts` and install `@google-cloud/vertexai` as needed.
5. Deploy the `api` to Cloud Run using the provided Dockerfile (to be added when moving to GCP).

## Scripts
- Web: `pnpm dev`, `pnpm build`, `pnpm start`, `pnpm lint`
- API: `pnpm dev`, `pnpm build`, `pnpm start`, `pnpm lint`

## License
MIT (or choose your preferred license).
