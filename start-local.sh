#!/bin/bash
echo "🚀 Starting Ultra Premium Landing..."
docker-compose down
docker-compose up --build -d
echo ""
echo "⏳ Waiting 15 seconds for services to start..."
sleep 15
echo ""
echo "✅ Ready!"
echo "🌐 Frontend: http://localhost:3000"
echo "🔧 Admin: http://localhost:3000/admin"
echo "   Login: admin@example.com / admin123"
