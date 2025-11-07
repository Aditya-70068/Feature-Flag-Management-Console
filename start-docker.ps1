# PowerShell script to build and start Docker containers

Write-Host "Building and starting Docker containers..." -ForegroundColor Green

# Build and start all services
docker-compose up -d --build

Write-Host "`nWaiting for services to be ready..." -ForegroundColor Yellow
Start-Sleep -Seconds 10

Write-Host "`nSeeding database..." -ForegroundColor Green
docker-compose exec -T backend npm run seed

Write-Host "`n✅ All services are running!" -ForegroundColor Green
Write-Host "Frontend: http://localhost" -ForegroundColor Cyan
Write-Host "Backend: http://localhost:5000" -ForegroundColor Cyan
Write-Host "`nView logs: docker-compose logs -f" -ForegroundColor Yellow
Write-Host "Stop services: docker-compose down" -ForegroundColor Yellow

