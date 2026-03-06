#!/bin/bash

# Kill existing processes
pkill -f "node"
sleep 2

echo "🚀 Starting Ultra Premium Landing with MongoDB Atlas..."
echo ""

cd ~/ultra-premium-landing/backend

# Check if .env exists
if [ ! -f ".env" ]; then
    echo "❌ No .env file found!"
    exit 1
fi

echo "🔧 Starting Backend on port 5000..."
npm start &
BACKEND_PID=$!

# Wait for backend to be ready
sleep 3

cd ~/ultra-premium-landing/frontend

echo "🎨 Starting Frontend..."
echo "   Frontend will be available at http://localhost:5173"
echo ""

npm run dev &
FRONTEND_PID=$!

echo ""
echo "✅ Services starting..."
sleep 2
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
pkill -f "mongod" 2>/dev/null
echo "👋 Services stopped"
