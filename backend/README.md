# Feature Flag Backend API

Express.js backend API for feature flag management.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Copy environment file:
```bash
cp .env.example .env
```

3. Configure `.env`:
```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/feature-flags
REDIS_HOST=localhost
REDIS_PORT=6379
JWT_SECRET=your-super-secret-jwt-key
JWT_EXPIRE=7d
CORS_ORIGIN=http://localhost:5173
```

4. Seed database:
```bash
npm run seed
```

5. Start server:
```bash
npm run dev
```

## API Endpoints

See main README.md for complete API documentation.

## Testing

```bash
npm test
```

## Production

```bash
npm start
```

