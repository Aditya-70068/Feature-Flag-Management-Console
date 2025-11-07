# How to Access Your Application

## 🌐 Frontend (Web Interface)

### Method 1: Open in Browser
1. Open your web browser (Chrome, Edge, Firefox, etc.)
2. Type in the address bar: `http://localhost`
3. Press Enter

### Method 2: Click the Link
- **Windows**: Right-click on `http://localhost` and select "Open Link"
- Or copy and paste: `http://localhost` into your browser

### What You'll See
- Login page for the Feature Flag Console
- After logging in, you'll see the dashboard with all feature flags

### Default Login Credentials
- **Admin**: `admin@example.com` / `admin123`
- **Editor**: `editor@example.com` / `editor123`
- **Viewer**: `viewer@example.com` / `viewer123`

---

## 🔌 Backend API

### Method 1: Using Browser
Open in browser: `http://localhost:5000/api/flags`

**Note**: Some endpoints require authentication, so you'll need to use a tool like Postman or curl.

### Method 2: Using PowerShell (curl)
```powershell
# Health check (no auth needed)
curl http://localhost:5000/health

# Get flags (requires authentication token)
curl -H "Authorization: Bearer YOUR_TOKEN" http://localhost:5000/api/flags
```

### Method 3: Using Postman or Insomnia
1. Open Postman/Insomnia
2. Create a new request
3. Set URL to: `http://localhost:5000/api/flags`
4. Add header: `Authorization: Bearer YOUR_TOKEN`
5. Send request

### Method 4: Using Browser Developer Tools
1. Open browser (F12 for DevTools)
2. Go to Console tab
3. Type:
```javascript
fetch('http://localhost:5000/health')
  .then(r => r.json())
  .then(console.log)
```

---

## 🏥 Health Check Endpoint

### Quick Test
Open in browser: `http://localhost:5000/health`

**Expected Response:**
```json
{
  "status": "healthy",
  "timestamp": "2024-...",
  "services": {
    "mongodb": "healthy",
    "redis": "healthy"
  }
}
```

### Using PowerShell
```powershell
# Simple check
Invoke-WebRequest -Uri http://localhost:5000/health | Select-Object -ExpandProperty Content

# Pretty JSON
curl http://localhost:5000/health | ConvertFrom-Json | ConvertTo-Json
```

---

## 📋 Complete API Endpoints

### Public Endpoints (No Auth)
- `GET http://localhost:5000/health` - Health check
- `POST http://localhost:5000/api/auth/register` - Register user
- `POST http://localhost:5000/api/auth/login` - Login

### Protected Endpoints (Require Auth Token)
- `GET http://localhost:5000/api/flags` - List all flags
- `GET http://localhost:5000/api/flags/:key` - Get single flag
- `POST http://localhost:5000/api/flags` - Create flag
- `PUT http://localhost:5000/api/flags/:key` - Update flag
- `POST http://localhost:5000/api/evaluate` - Evaluate flag
- `GET http://localhost:5000/api/audit` - Get audit logs
- `GET http://localhost:5000/api/stream` - SSE stream (real-time updates)

---

## 🔑 Getting an Auth Token

### Step 1: Login via API
```powershell
$body = @{
    email = "admin@example.com"
    password = "admin123"
} | ConvertTo-Json

$response = Invoke-RestMethod -Uri "http://localhost:5000/api/auth/login" `
    -Method POST `
    -Body $body `
    -ContentType "application/json"

$token = $response.token
Write-Host "Token: $token"
```

### Step 2: Use Token in Requests
```powershell
$headers = @{
    Authorization = "Bearer $token"
}

Invoke-RestMethod -Uri "http://localhost:5000/api/flags" `
    -Headers $headers
```

---

## 🧪 Quick Test Commands

### Test Health
```powershell
curl http://localhost:5000/health
```

### Test Frontend
```powershell
Start-Process "http://localhost"
```

### Test Backend API
```powershell
# Login and get token
$login = @{
    email = "admin@example.com"
    password = "admin123"
} | ConvertTo-Json

$result = Invoke-RestMethod -Uri "http://localhost:5000/api/auth/login" `
    -Method POST -Body $login -ContentType "application/json"

# Use token to get flags
$headers = @{ Authorization = "Bearer $($result.token)" }
Invoke-RestMethod -Uri "http://localhost:5000/api/flags" -Headers $headers
```

---

## 🐛 Troubleshooting

### Can't Access Frontend
- Check if container is running: `docker-compose ps`
- Check frontend logs: `docker-compose logs frontend`
- Try: `http://127.0.0.1` instead of `localhost`

### Can't Access Backend
- Check if backend is healthy: `curl http://localhost:5000/health`
- Check backend logs: `docker-compose logs backend`
- Verify port 5000 is not in use by another application

### Connection Refused
- Make sure containers are running: `docker-compose ps`
- Restart containers: `docker-compose restart`

---

## 📱 Mobile/Network Access

If you want to access from another device on your network:

1. Find your computer's IP address:
   ```powershell
   ipconfig | findstr IPv4
   ```

2. Use your IP instead of localhost:
   - Frontend: `http://YOUR_IP`
   - Backend: `http://YOUR_IP:5000`

**Note**: Make sure your firewall allows connections on ports 80 and 5000.

