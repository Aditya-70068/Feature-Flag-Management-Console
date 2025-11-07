#!/bin/bash
# Bash script to build and start Docker containers

echo "Building and starting Docker containers..."

# Build and start all services
docker-compose up -d --build

echo ""
echo "Waiting for services to be ready..."
sleep 10

echo ""
echo "Seeding database..."
docker-compose exec -T backend npm run seed

echo ""
echo "✅ All services are running!"
echo "Frontend: http://localhost"
echo "Backend: http://localhost:5000"
echo ""
echo "View logs: docker-compose logs -f"
echo "Stop services: docker-compose down"

