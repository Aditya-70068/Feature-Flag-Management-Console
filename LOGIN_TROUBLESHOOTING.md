# Login Troubleshooting Guide

## ✅ Fixed Issues

1. **CORS Configuration** - Updated to allow both `localhost` and `127.0.0.1`
2. **Password Hashing** - Fixed seed script to properly hash passwords

## 🔍 If Login Still Fails

### Check Browser Console
1. Open browser DevTools (F12)
2. Go to Console tab
3. Try to login
4. Look for errors - they will show the exact issue

### Check Network Tab
1. Open browser DevTools (F12)
2. Go to Network tab
3. Try to login
4. Find the `/api/auth/login` request
5. Check:
   - Status code (should be 200)
   - Request URL (should be `http://localhost:5000/api/auth/login` or `http://127.0.0.1:5000/api/auth/login`)
   - Response body (should contain token and user)

### Common Issues

#### 1. CORS Error
**Error**: `Access to XMLHttpRequest at 'http://localhost:5000/api/auth/login' from origin 'http://127.0.0.1' has been blocked by CORS policy`

**Solution**: Already fixed - backend now allows both origins. If still happening, restart backend:
```bash
docker-compose restart backend
```

#### 2. Network Error / Connection Refused
**Error**: `Network Error` or `ERR_CONNECTION_REFUSED`

**Solution**: 
- Check if backend is running: `docker-compose ps`
- Check backend logs: `docker-compose logs backend`
- Verify backend is accessible: `curl http://localhost:5000/health`

#### 3. 401 Unauthorized
**Error**: `401` status with "Invalid credentials"

**Solution**:
- Verify user exists: `docker-compose exec mongodb mongosh feature-flags --eval "db.users.find({email: 'admin@example.com'})"`
- Reseed database: `docker-compose exec backend npm run seed`
- Check password is hashed correctly

#### 4. Wrong API URL
**Error**: Request goes to wrong URL

**Solution**: 
- Check frontend API config in browser console: `localStorage.getItem('token')` won't help, but check Network tab
- Frontend should call: `http://localhost:5000/api/auth/login` or `http://127.0.0.1:5000/api/auth/login`
- If using Docker, frontend container uses `VITE_API_URL` env var

### Manual Test

Test the API directly:

**PowerShell:**
```powershell
$body = @{email="admin@example.com";password="admin123"} | ConvertTo-Json
Invoke-RestMethod -Uri "http://localhost:5000/api/auth/login" -Method POST -Body $body -ContentType "application/json"
```

**Browser:**
Open: `http://localhost:5000/health` - should return JSON

### Reset Everything

If nothing works:
```bash
# Stop all
docker-compose down

# Remove volumes (clears database)
docker-compose down -v

# Rebuild and start
docker-compose up -d --build

# Seed database
docker-compose exec backend npm run seed

# Check logs
docker-compose logs -f
```

## ✅ Current Status

- ✅ Backend API login works (tested via curl)
- ✅ CORS allows both localhost and 127.0.0.1
- ✅ Passwords are properly hashed
- ✅ Users exist in database

**Next Step**: Check browser console for specific error message when login fails.

