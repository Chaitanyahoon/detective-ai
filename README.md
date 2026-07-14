# DetectiveAI

> Autonomous Business Intelligence Assistant — Upload datasets, get instant insights.

![DetectiveAI](https://img.shields.io/badge/DetectiveAI-v1.0-8B5CF6?style=for-the-badge)
![Next.js](https://img.shields.io/badge/Next.js-15-black?style=flat-square)
![FastAPI](https://img.shields.io/badge/FastAPI-0.115-009688?style=flat-square)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-16-336791?style=flat-square)
![Python](https://img.shields.io/badge/Python-3.12-3776AB?style=flat-square)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square)

## Overview

DetectiveAI is a production-quality SaaS web application that functions as an autonomous data analyst. Upload any dataset, and DetectiveAI will automatically:

- **Profile** your data (rows, columns, types, health score)
- **Clean** with intelligent suggestions (missing values, duplicates, outliers)
- **Visualize** with auto-generated charts (correlation matrices, histograms, trends)
- **Detect KPIs** (revenue, profit, orders, customers)
- **Discover insights** (correlations, patterns, anomalies)
- **Run statistics** (t-tests, ANOVA, chi-square, regression)
- **Detect anomalies** (Isolation Forest, Z-score, IQR, DBSCAN)
- **Forecast** future trends (Prophet, 30/90-day predictions)
- **Generate reports** (PDF, DOCX)

No manual configuration required. No API keys needed.

## Tech Stack

### Frontend
- Next.js 15 (App Router)
- React 19
- TypeScript
- TailwindCSS
- shadcn/ui
- TanStack Query v5
- Zustand
- Motion (animations)
- Apache ECharts

### Backend
- FastAPI
- Python 3.12
- SQLAlchemy 2.0 (async)
- Alembic
- Polars + Pandas
- SciPy + statsmodels
- scikit-learn
- Prophet

### Database
- PostgreSQL 16

## Getting Started

### Prerequisites

- Node.js 20+
- Python 3.12+
- Docker & Docker Compose (recommended)

### Quick Start (Docker)

```bash
# Clone the repository
git clone <repo-url>
cd detective-ai

# Start all services
docker-compose up -d

# Frontend (in a new terminal)
cd frontend
npm install
npm run dev
```

The app will be available at:
- Frontend: http://localhost:3000
- Backend API: http://localhost:8000
- API Docs: http://localhost:8000/docs

### Manual Setup

#### Backend

```bash
cd backend

# Create virtual environment
python -m venv venv
source venv/bin/activate  # or `venv\Scripts\activate` on Windows

# Install dependencies
pip install -r requirements.txt

# Set up environment
cp .env.example .env
# Edit .env with your database credentials

# Run migrations
alembic upgrade head

# Start server
uvicorn app.main:app --reload --port 8000
```

#### Frontend

```bash
cd frontend

# Install dependencies
npm install

# Start dev server
npm run dev
```

## Project Structure

```
├── backend/
│   ├── app/
│   │   ├── api/          # API routes
│   │   ├── core/         # Config, security, dependencies
│   │   ├── database/     # SQLAlchemy session
│   │   ├── models/       # Database models
│   │   ├── repositories/ # Data access layer
│   │   ├── schemas/      # Pydantic schemas
│   │   ├── services/     # Business logic
│   │   └── templates/    # Report templates
│   ├── alembic/          # Database migrations
│   ├── uploads/          # Uploaded files
│   └── requirements.txt
├── frontend/
│   ├── src/
│   │   ├── app/          # Next.js pages
│   │   ├── components/   # React components
│   │   ├── hooks/        # Custom hooks
│   │   ├── lib/          # Utilities
│   │   ├── store/        # Zustand stores
│   │   └── types/        # TypeScript types
│   └── package.json
├── docker-compose.yml
└── README.md
```

## Features

| Feature | Description |
|---------|-------------|
| Auth | Email/password + Google OAuth + JWT |
| Upload | CSV, Excel, JSON, Parquet (up to 500MB) |
| Profiling | Auto-detect types, health score, column stats |
| Cleaning | Smart suggestions with one-click fixes |
| EDA | Auto-generated charts and visualizations |
| KPIs | Auto-detected business metrics |
| Insights | Rule-based pattern discovery |
| Statistics | Automated hypothesis testing |
| Anomalies | Multi-method anomaly detection |
| Forecasting | Prophet-based time series prediction |
| Reports | PDF/DOCX generation |
| History | Search and reopen past analyses |

## Architecture

The application follows **clean architecture** with clear separation of concerns:

- **API Layer**: Thin routes that validate input and call services
- **Service Layer**: Business logic, framework-agnostic
- **Repository Layer**: Data access abstraction
- **Model Layer**: Database entities

The **InsightProvider** interface enables a pluggable AI layer:

```python
class InsightProvider(ABC):
    async def summarize(self, data) -> str: ...
    async def explain(self, insight) -> str: ...
    async def recommend(self, insights) -> list[str]: ...
    async def chat(self, message, context) -> str: ...
```

Currently uses rule-based logic. Can be swapped for OpenAI, Claude, Gemini, or Ollama without frontend changes.

## License

MIT
