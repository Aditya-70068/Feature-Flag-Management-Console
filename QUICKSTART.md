# Quick Start Guide

## Prerequisites
- Node.js 20+
- MongoDB 7+ (or Docker)
- Redis 7+ (or Docker)

## Quick Setup with Docker

1. **Clone and setup:**
```bash
# Copy environment files
cp .env.example .env
cp backend/.env.example backend/.env

# Edit backend/.env and set:
# JWT_SECRET=your-secret-key-here
# MONGODB_URI=mongodb://mongodb:27017/feature-flags
# REDIS_HOST=redis
```

2. **Start all services:**
```bash
docker-compose up -d
```

3. **Seed initial data:**
```bash
docker-compose exec backend npm run seed
```

4. **Access the application:**
- Frontend: http://localhost
- Backend API: http://localhost:5000
- MongoDB: localhost:27017
- Redis: localhost:6379

## Manual Setup

### Backend

```bash
cd backend
npm install
cp .env.example .env
# Edit .env with your MongoDB and Redis connection strings
npm run seed
npm run dev
```

### Frontend

```bash
npm install
cp .env.example .env
# Edit .env with VITE_API_URL=http://localhost:5000/api
npm run dev
```

## Default Login Credentials

After seeding:
- **Admin**: admin@example.com / admin123
- **Editor**: editor@example.com / editor123  
- **Viewer**: viewer@example.com / viewer123

## Testing

```bash
# Backend tests
cd backend
npm test

# Frontend build
npm run build
```

## Troubleshooting

1. **MongoDB connection error**: Ensure MongoDB is running and connection string is correct
2. **Redis connection error**: Application will degrade gracefully to MongoDB-only mode
3. **Port conflicts**: Change ports in docker-compose.yml or .env files
4. **CORS errors**: Update CORS_ORIGIN in backend/.env to match your frontend URL

