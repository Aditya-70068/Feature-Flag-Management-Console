# Feature Flag Management Console

A production-grade MERN stack application for managing feature flags with real-time updates, Redis caching, and comprehensive audit logging.

## 🚀 Features

- **Real-time Updates**: Server-Sent Events (SSE) for instant flag updates
- **Targeting Rules**: Environment, user segments, roles, regions, and percentage rollouts
- **Multivariate Flags**: Support for boolean and multivariate flag types
- **Audit Logging**: Complete change history with diff views
- **Role-Based Access**: Admin, Editor, and Viewer roles
- **Redis Caching**: Low-latency flag evaluations with Redis
- **JWT Authentication**: Secure API access
- **Evaluation Service**: Deterministic flag evaluation with consistent bucketing

## 📋 Prerequisites

- Node.js 20+
- MongoDB 7+
- Redis 7+
- Docker & Docker Compose (optional)

## 🛠️ Setup

### Option 1: Docker Compose (Recommended)

1. Clone the repository
2. Copy `.env.example` to `.env` and configure
3. Run:
```bash
docker-compose up -d
```

This will start:
- MongoDB on port 27017
- Redis on port 6379
- Backend API on port 5000
- Frontend on port 80

### Option 2: Manual Setup

#### Backend

```bash
cd backend
npm install
cp .env.example .env
# Edit .env with your configuration
npm run seed  # Seed demo data
npm run dev
```

#### Frontend

```bash
npm install
cp .env.example .env
# Edit .env with VITE_API_URL
npm run dev
```

## 🔐 Default Credentials

After seeding:
- **Admin**: admin@example.com / admin123
- **Editor**: editor@example.com / editor123
- **Viewer**: viewer@example.com / viewer123

## 📡 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login
- `GET /api/auth/me` - Get current user

### Flags
- `GET /api/flags` - List all flags
- `GET /api/flags/:key` - Get single flag
- `POST /api/flags` - Create flag (admin/editor)
- `PUT /api/flags/:key` - Update flag (admin/editor)
- `POST /api/flags/:key/activate` - Activate flag
- `POST /api/flags/:key/archive` - Archive flag
- `POST /api/flags/:key/toggle` - Toggle enable/disable

### Evaluation
- `POST /api/evaluate` - Evaluate single flag
- `POST /api/evaluate/batch` - Evaluate multiple flags

### Audit
- `GET /api/audit` - Get audit logs (admin/editor)

### Real-time
- `GET /api/stream` - SSE endpoint for real-time updates

### Health
- `GET /health` - Health check

## 🧪 Testing

```bash
# Backend tests
cd backend
npm test

# Frontend build
npm run build
```

## 🐳 Docker

Build images:
```bash
docker-compose build
```

Run services:
```bash
docker-compose up
```

## 📦 Deployment

The project includes GitHub Actions workflow for CI/CD:
- Runs tests on push/PR
- Builds Docker images
- Pushes to DockerHub on main branch merge

Configure secrets in GitHub:
- `DOCKERHUB_USERNAME`
- `DOCKERHUB_TOKEN`

## 🏗️ Architecture

- **Backend**: Express.js + MongoDB + Redis
- **Frontend**: React + Vite + TailwindCSS + Zustand
- **Real-time**: Server-Sent Events (SSE)
- **Caching**: Redis with MongoDB fallback
- **Authentication**: JWT tokens

## 📝 License

ISC
