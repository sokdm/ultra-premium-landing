#!/bin/bash

# Colors for output
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

echo -e "${GREEN}🚀 Starting Ultra Premium Landing (Dev Mode)${NC}"
echo ""

# Check if MongoDB is installed
if ! command -v mongod &> /dev/null; then
    echo -e "${YELLOW}⚠️  MongoDB not found. Installing...${NC}"
    pkg install mongodb -y
    mkdir -p ~/mongodb-data
fi

# Start MongoDB in background
echo -e "${BLUE}📦 Starting MongoDB...${NC}"
mongod --dbpath ~/mongodb-data --fork --logpath ~/mongodb.log

# Install dependencies if needed
if [ ! -d "backend/node_modules" ]; then
    echo -e "${BLUE}📦 Installing Backend Dependencies...${NC}"
    cd backend && npm install && cd ..
fi

if [ ! -d "frontend/node_modules" ]; then
    echo -e "${BLUE}📦 Installing Frontend Dependencies...${NC}"
    cd frontend && npm install && cd ..
fi

# Create .env for backend if not exists
if [ ! -f "backend/.env" ]; then
    echo -e "${BLUE}⚙️  Creating backend config...${NC}"
    cat > backend/.env << 'ENVFILE'
PORT=5000
MONGODB_URI=mongodb://localhost:27017/landing_cms
JWT_SECRET=dev-secret-key-change-in-production
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=admin123
ENVFILE
fi

# Start Backend in background
echo -e "${BLUE}🔧 Starting Backend Server...${NC}"
cd backend
npm start &
BACKEND_PID=$!
cd ..

# Wait for backend to start
sleep 3

# Start Frontend
echo -e "${BLUE}🎨 Starting Frontend Dev Server...${NC}"
cd frontend
npm run dev &
FRONTEND_PID=$!
cd ..

echo ""
echo -e "${GREEN}✅ All services started!${NC}"
echo ""
echo -e "${YELLOW}🌐 Frontend:${NC} http://localhost:5173"
echo -e "${YELLOW}🔧 Admin:${NC} http://localhost:5173/admin"
echo -e "${YELLOW}⚙️  API:${NC} http://localhost:5000"
echo ""
echo -e "${YELLOW}🔑 Login:${NC} admin@example.com / admin123"
echo ""
echo "Press Ctrl+C to stop all services"

# Wait for interrupt
wait

# Cleanup on exit
trap "kill $BACKEND_PID $FRONTEND_PID; pkill mongod; exit" INT
