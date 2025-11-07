# Deployment Guide

## 🐳 Docker Deployment

### Production Docker Compose

Create `docker-compose.prod.yml`:

```yaml
version: '3.8'

services:
  mongodb:
    image: mongo:7
    restart: always
    volumes:
      - mongodb_data:/data/db
    environment:
      MONGO_INITDB_ROOT_USERNAME: admin
      MONGO_INITDB_ROOT_PASSWORD: ${MONGO_PASSWORD}
    networks:
      - app-network

  redis:
    image: redis:7-alpine
    restart: always
    command: redis-server --requirepass ${REDIS_PASSWORD}
    volumes:
      - redis_data:/data
    networks:
      - app-network

  backend:
    build:
      context: ./backend
      dockerfile: Dockerfile
    restart: always
    environment:
      NODE_ENV: production
      MONGODB_URI: mongodb://admin:${MONGO_PASSWORD}@mongodb:27017/feature-flags?authSource=admin
      REDIS_HOST: redis
      REDIS_PASSWORD: ${REDIS_PASSWORD}
      JWT_SECRET: ${JWT_SECRET}
      CORS_ORIGIN: ${FRONTEND_URL}
    depends_on:
      - mongodb
      - redis
    networks:
      - app-network

  frontend:
    build:
      context: .
      dockerfile: Dockerfile
    restart: always
    environment:
      VITE_API_URL: ${API_URL}
    depends_on:
      - backend
    networks:
      - app-network

volumes:
  mongodb_data:
  redis_data:

networks:
  app-network:
    driver: bridge
```

### Deploy

```bash
docker-compose -f docker-compose.prod.yml up -d
```

## ☁️ Cloud Deployment

### AWS (ECS/EKS)

1. **Build and push images to ECR:**
```bash
aws ecr get-login-password --region us-east-1 | docker login --username AWS --password-stdin <account>.dkr.ecr.us-east-1.amazonaws.com

docker build -t feature-flag-backend ./backend
docker tag feature-flag-backend:latest <account>.dkr.ecr.us-east-1.amazonaws.com/feature-flag-backend:latest
docker push <account>.dkr.ecr.us-east-1.amazonaws.com/feature-flag-backend:latest
```

2. **Use RDS for MongoDB or DocumentDB**
3. **Use ElastiCache for Redis**
4. **Configure ECS task definitions with environment variables**

### Google Cloud (GKE)

1. **Build and push to GCR:**
```bash
gcloud builds submit --tag gcr.io/PROJECT_ID/feature-flag-backend ./backend
```

2. **Deploy to GKE:**
```bash
kubectl apply -f k8s/
```

### Azure (AKS)

1. **Build and push to ACR:**
```bash
az acr build --registry <registry-name> --image feature-flag-backend:latest ./backend
```

2. **Deploy to AKS**

## 🔒 Security Checklist

- [ ] Change default JWT secret
- [ ] Enable MongoDB authentication
- [ ] Set Redis password
- [ ] Use HTTPS/TLS
- [ ] Configure CORS properly
- [ ] Set up rate limiting
- [ ] Enable Helmet security headers
- [ ] Use environment variables for secrets
- [ ] Set up proper logging
- [ ] Configure firewall rules
- [ ] Regular security updates
- [ ] Set up monitoring and alerts

## 📊 Monitoring

### Health Checks

- Backend: `GET /health`
- Frontend: Check nginx status

### Metrics to Monitor

- API response times
- Error rates
- Redis cache hit rate
- MongoDB connection pool
- Memory usage
- CPU usage
- Request rate

### Recommended Tools

- **APM**: New Relic, Datadog, or Elastic APM
- **Logging**: ELK Stack, CloudWatch, or Stackdriver
- **Monitoring**: Prometheus + Grafana
- **Error Tracking**: Sentry or Rollbar

## 🔄 CI/CD Pipeline

The project includes GitHub Actions workflow (`.github/workflows/feature-flags.yml`).

### Setup

1. Add secrets to GitHub:
   - `DOCKERHUB_USERNAME`
   - `DOCKERHUB_TOKEN`

2. Push to `main` branch triggers:
   - Tests
   - Docker image builds
   - Image push to DockerHub

### Custom Deployment

Add deployment step to workflow:

```yaml
- name: Deploy to production
  run: |
    ssh user@server "cd /app && docker-compose pull && docker-compose up -d"
```

## 📦 Environment Variables (Production)

### Backend
```env
NODE_ENV=production
PORT=5000
MONGODB_URI=mongodb://user:pass@host:27017/feature-flags
REDIS_HOST=redis-host
REDIS_PORT=6379
REDIS_PASSWORD=secure-password
JWT_SECRET=very-secure-secret-min-32-chars
JWT_EXPIRE=7d
CORS_ORIGIN=https://yourdomain.com
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100
```

### Frontend
```env
VITE_API_URL=https://api.yourdomain.com/api
```

## 🚀 Scaling

### Horizontal Scaling

- **Backend**: Run multiple instances behind load balancer
- **Frontend**: Use CDN (CloudFront, Cloudflare)
- **MongoDB**: Use replica sets
- **Redis**: Use Redis Cluster

### Vertical Scaling

- Increase container resources
- Optimize database queries
- Add more Redis memory
- Enable connection pooling

## 📝 Backup Strategy

1. **MongoDB Backups:**
```bash
mongodump --uri="mongodb://..." --out=/backup
```

2. **Redis Backups:**
```bash
redis-cli --rdb /backup/redis.rdb
```

3. **Automated Backups:**
- Schedule daily backups
- Store in S3/GCS/Azure Blob
- Test restore procedures

