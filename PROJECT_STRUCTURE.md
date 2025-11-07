# Project Structure

```
feature-flag/
├── backend/                 # Node.js + Express Backend
│   ├── config/            # Configuration files
│   │   ├── database.js    # MongoDB connection
│   │   ├── logger.js      # Winston logger
│   │   └── redis.js       # Redis client & helpers
│   ├── middleware/        # Express middleware
│   │   ├── auth.js        # JWT authentication
│   │   ├── errorHandler.js # Error handling
│   │   └── rateLimiter.js # Rate limiting
│   ├── models/           # Mongoose models
│   │   ├── Flag.js       # Feature flag model
│   │   ├── Audit.js      # Audit log model
│   │   └── User.js       # User model
│   ├── routes/           # API routes
│   │   ├── auth.js       # Authentication routes
│   │   ├── flags.js      # Flag CRUD routes
│   │   ├── evaluate.js   # Evaluation routes
│   │   ├── audit.js      # Audit log routes
│   │   ├── stream.js     # SSE streaming
│   │   └── health.js     # Health check
│   ├── services/         # Business logic
│   │   ├── evaluator.js  # Flag evaluation service
│   │   └── auditService.js # Audit service
│   ├── utils/           # Utilities
│   │   └── diff.js      # Diff utility
│   ├── scripts/         # Scripts
│   │   └── seed.js      # Database seeding
│   ├── tests/           # Tests
│   ├── server.js        # Express server entry
│   └── package.json
│
├── src/                  # React Frontend
│   ├── components/      # React components
│   │   ├── Header.tsx
│   │   ├── FlagCard.tsx
│   │   ├── FlagForm.tsx
│   │   ├── SearchBar.tsx
│   │   ├── FilterBar.tsx
│   │   ├── Spinner.tsx
│   │   ├── ToggleSwitch.tsx
│   │   └── icons/
│   ├── pages/           # Page components
│   │   ├── Dashboard.tsx
│   │   ├── FlagDetail.tsx
│   │   ├── NewFlag.tsx
│   │   ├── AuditLog.tsx
│   │   ├── Simulate.tsx
│   │   └── Login.tsx
│   ├── services/        # API services
│   │   ├── flagService.ts
│   │   ├── authService.ts
│   │   ├── auditService.ts
│   │   └── sseService.ts
│   ├── store/           # State management
│   │   └── authStore.ts # Zustand auth store
│   ├── config/          # Configuration
│   │   └── api.ts       # Axios setup
│   ├── App.tsx          # Main app component
│   └── index.css        # Global styles
│
├── components/          # OLD - Can be removed
├── services/           # OLD - Can be removed
│
├── docker-compose.yml   # Docker Compose config
├── Dockerfile          # Frontend Dockerfile
├── nginx.conf          # Nginx config
├── package.json        # Frontend dependencies
├── vite.config.ts     # Vite config
├── tailwind.config.js # Tailwind config
├── tsconfig.json      # TypeScript config
├── types.ts           # TypeScript types
├── index.tsx          # React entry point
├── index.html         # HTML template
├── README.md          # Main documentation
└── QUICKSTART.md      # Quick start guide
```

## Key Files

### Backend Entry Point
- `backend/server.js` - Express server setup and startup

### Frontend Entry Point
- `index.tsx` - React app entry point
- `src/App.tsx` - Main app component with routing

### Configuration
- `backend/.env.example` - Backend environment variables template
- `.env.example` - Frontend environment variables template
- `docker-compose.yml` - Full stack Docker setup

### Documentation
- `README.md` - Complete project documentation
- `QUICKSTART.md` - Quick start guide
- `PROJECT_STRUCTURE.md` - This file

