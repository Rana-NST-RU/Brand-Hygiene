# Brand Hygiene Platform

An AI-Powered Brand Hygiene Intelligence Platform that onboards brands, extracts brand identity automatically using LLMs, stores structured brand data, and enables brand hygiene analytics.

## Tech Stack

- **Frontend**: React.js
- **Backend**: Node.js (Express)
- **LLM**: Groq API
- **Database**: MySQL
- **ORM**: Sequelize / Prisma

## Project Structure

```
brand-hygiene-platform/
├── frontend/       # React frontend
├── backend/        # Node.js backend
├── docs/           # Documentation
├── scripts/        # Utility scripts
├── docker/         # Docker configuration
├── .env            # Environment variables
└── README.md
```

## Getting Started

1. Clone the repository
2. Copy `.env` and fill in your credentials
3. Install dependencies in `frontend/` and `backend/`
4. Run the backend: `npm run dev` inside `backend/`
5. Run the frontend: `npm run dev` inside `frontend/`

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/v1/brand/onboard` | Brand onboarding |
| POST | `/api/v1/upload` | Upload brand document |
| POST | `/api/v1/llm/extract` | Extract brand data via LLM |
| GET | `/api/v1/brand/:id` | Get brand data |
