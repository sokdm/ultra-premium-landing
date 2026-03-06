#!/bin/bash

# Kill existing processes
pkill -f "node"
pkill -f "mongod"
sleep 2

echo "🚀 Starting Ultra Premium Landing..."

# Start MongoDB
echo "📦 Starting MongoDB..."
mongod --dbpath ~/mongodb-data --fork --logpath ~/mongodb.log --bind_ip 127.0.0.1

if [ $? -ne 0 ]; then
    echo "⚠️  MongoDB failed to start, trying without fork..."
    mongod --dbpath ~/mongodb-data --bind_ip 127.0.0.1 &
    sleep 5
fi

# Wait for MongoDB
sleep 3

# Check if MongoDB is running
if ! pgrep -x "mongod" > /dev/null; then
    echo "❌ MongoDB failed to start!"
    echo "Try running manually: mongod --dbpath ~/mongodb-data"
    exit 1
fi

echo "✅ MongoDB running"

# Setup backend
cd ~/ultra-premium-landing/backend

# Create .env
cat > .env << 'ENVFILE'
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/landing_cms
JWT_SECRET=dev-secret-key-change-in-production
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=admin123
ENVFILE

# Start backend
echo "🔧 Starting Backend..."
npm start &
BACKEND_PID=$!

cd ~/ultra-premium-landing/frontend

# Start frontend
echo "🎨 Starting Frontend..."
npm run dev &
FRONTEND_PID=$!

echo ""
echo "✅ All services started!"
echo ""
echo "🌐 Frontend: http://localhost:5173"
echo "🔧 Admin: http://localhost:5173/admin"
echo "⚙️  API: http://localhost:5000"
echo ""
echo "🔑 Login: admin@example.com / admin123"
echo ""
echo "Press Enter to stop all services..."
read

# Cleanup
kill $BACKEND_PID $FRONTEND_PID 2>/dev/null
pkill -f "mongod"
echo "👋 Services stopped"
