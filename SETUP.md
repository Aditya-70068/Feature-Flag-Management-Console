# Complete Setup Instructions

## 🚀 Quick Start (Docker - Recommended)

1. **Clone the repository**
```bash
cd "feature flag"
```

2. **Set up environment files**
```bash
# Backend
cp backend/.env.example backend/.env

# Frontend  
cp .env.example .env
```

3. **Edit `backend/.env`** - Set your JWT secret:
```env
JWT_SECRET=your-very-secret-key-here-min-32-chars
```

4. **Start everything with Docker**
```bash
docker-compose up -d
```

5. **Seed the database**
```bash
docker-compose exec backend npm run seed
```

6. **Access the application**
- Frontend: http://localhost
- Backend API: http://localhost:5000
- Health Check: http://localhost:5000/health

7. **Login with default credentials**
- Admin: `admin@example.com` / `admin123`
- Editor: `editor@example.com` / `editor123`
- Viewer: `viewer@example.com` / `viewer123`

## 📦 Manual Setup (Without Docker)

### Prerequisites
- Node.js 20+
- MongoDB 7+ running on localhost:27017
- Redis 7+ running on localhost:6379

### Backend Setup

```bash
cd backend
npm install
cp .env.example .env
# Edit .env with your settings
npm run seed
npm run dev
```

### Frontend Setup

```bash
# In project root
npm install
cp .env.example .env
# Edit .env: VITE_API_URL=http://localhost:5000/api
npm run dev
```

## 🧪 Testing

### Backend Tests
```bash
cd backend
npm test
```

### Frontend Build
```bash
npm run build
```

## 🐳 Docker Commands

```bash
# Start all services
docker-compose up -d

# View logs
docker-compose logs -f

# Stop all services
docker-compose down

# Rebuild and restart
docker-compose up -d --build

# Access backend container
docker-compose exec backend sh

# Seed database
docker-compose exec backend npm run seed
```

## 🔧 Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB is running: `mongod` or via Docker
- Check connection string in `backend/.env`
- Default: `mongodb://localhost:27017/feature-flags`

### Redis Connection Error
- Application will work without Redis (degraded mode)
- To use Redis: `redis-server` or via Docker
- Check `REDIS_HOST` and `REDIS_PORT` in `backend/.env`

### Port Conflicts
- Backend: Change `PORT` in `backend/.env` (default: 5000)
- Frontend: Change port in `vite.config.ts` (default: 5173)
- Docker: Edit `docker-compose.yml` ports section

### CORS Errors
- Update `CORS_ORIGIN` in `backend/.env` to match frontend URL
- Default: `http://localhost:5173`

### Build Errors
- Clear node_modules: `rm -rf node_modules backend/node_modules`
- Reinstall: `npm install` and `cd backend && npm install`
- Clear cache: `npm cache clean --force`

## 📝 Environment Variables

### Backend (.env)
```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/feature-flags
REDIS_HOST=localhost
REDIS_PORT=6379
JWT_SECRET=your-secret-key-here
JWT_EXPIRE=7d
CORS_ORIGIN=http://localhost:5173
```

### Frontend (.env)
```env
VITE_API_URL=http://localhost:5000/api
```

## 🎯 Next Steps

1. Change default JWT secret in production
2. Set up proper MongoDB authentication
3. Configure Redis password if needed
4. Update CORS origins for production
5. Set up SSL/TLS certificates
6. Configure proper logging levels
7. Set up monitoring and alerts

## 📚 Documentation

- [README.md](README.md) - Complete project documentation
- [QUICKSTART.md](QUICKSTART.md) - Quick reference
- [PROJECT_STRUCTURE.md](PROJECT_STRUCTURE.md) - Project structure

