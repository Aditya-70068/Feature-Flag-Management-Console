# Building and Running Docker Containers

## 🐳 Production Build (Recommended)

### Build and Start All Services

```bash
# Build and start all containers
docker-compose up -d --build

# View logs
docker-compose logs -f

# Check status
docker-compose ps
```

### Individual Service Commands

```bash
# Build only backend
docker-compose build backend

# Build only frontend
docker-compose build frontend

# Start specific service
docker-compose up -d mongodb redis backend frontend

# Restart a service
docker-compose restart backend

# Stop all services
docker-compose down

# Stop and remove volumes (clean slate)
docker-compose down -v
```

## 🔧 Development Mode

For development with hot reload:

```bash
# Use dev compose file
docker-compose -f docker-compose.dev.yml up -d --build

# View logs
docker-compose -f docker-compose.dev.yml logs -f backend
docker-compose -f docker-compose.dev.yml logs -f frontend
```

## 📦 Manual Build Steps

### Backend Container

```bash
cd backend
docker build -t feature-flag-backend .
docker run -p 5000:5000 \
  -e MONGODB_URI=mongodb://localhost:27017/feature-flags \
  -e REDIS_HOST=localhost \
  -e JWT_SECRET=your-secret \
  feature-flag-backend
```

### Frontend Container

```bash
# Build frontend
docker build -t feature-flag-frontend .

# Run frontend
docker run -p 80:80 feature-flag-frontend
```

## 🚀 Quick Start Commands

```bash
# 1. Build everything
docker-compose build

# 2. Start services
docker-compose up -d

# 3. Seed database
docker-compose exec backend npm run seed

# 4. Check logs
docker-compose logs -f

# 5. Access:
# - Frontend: http://localhost
# - Backend: http://localhost:5000
# - MongoDB: localhost:27017
# - Redis: localhost:6379
```

## 🔍 Troubleshooting

### Container Won't Start

```bash
# Check logs
docker-compose logs backend
docker-compose logs frontend

# Check if ports are in use
netstat -an | grep 5000
netstat -an | grep 80

# Rebuild without cache
docker-compose build --no-cache
```

### Backend Connection Issues

```bash
# Check if MongoDB is ready
docker-compose exec mongodb mongosh --eval "db.adminCommand('ping')"

# Check if Redis is ready
docker-compose exec redis redis-cli ping

# Test backend health
curl http://localhost:5000/health
```

### Frontend Build Fails

```bash
# Check build logs
docker-compose build frontend

# Build manually to see errors
docker build -t feature-flag-frontend .

# Check if all files are copied
docker run --rm feature-flag-frontend ls -la /usr/share/nginx/html
```

### Permission Issues

```bash
# Fix log directory permissions
sudo chown -R $USER:$USER backend/logs

# Or run with user flag
docker-compose up -d --user "$(id -u):$(id -g)"
```

## 📊 Container Status

```bash
# List all containers
docker-compose ps

# Container resource usage
docker stats

# Inspect a container
docker-compose exec backend sh
docker-compose exec frontend sh
```

## 🔄 Update and Rebuild

```bash
# Pull latest code
git pull

# Rebuild and restart
docker-compose up -d --build

# Or rebuild specific service
docker-compose build backend
docker-compose up -d backend
```

## 🧹 Cleanup

```bash
# Stop and remove containers
docker-compose down

# Remove volumes (deletes data!)
docker-compose down -v

# Remove images
docker-compose down --rmi all

# Full cleanup
docker system prune -a --volumes
```

