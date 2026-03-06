#!/bin/bash

# Ultra Premium Landing - Termux Setup Script
# Run this in Termux to set up the development environment

echo "🚀 Setting up Ultra Premium Landing in Termux..."

# Update packages
pkg update -y
pkg upgrade -y

# Install required packages
pkg install -y nodejs git docker docker-compose

# Start docker daemon (if not running)
if ! pgrep -x "docker" > /dev/null; then
    echo "Starting Docker daemon..."
    dockerd &
    sleep 5
fi

# Create project structure
mkdir -p ultra-premium-landing && cd ultra-premium-landing

# Create all project files (copy from previous EOF blocks)
echo "✅ Dependencies installed"
echo ""
echo "Next steps:"
echo "1. Copy all the docker-compose.yml and project files"
echo "2. Run: docker-compose up --build"
echo "3. Access: Frontend http://localhost:3000 | Admin http://localhost:3000/admin"
echo "4. API: http://localhost:5000"
echo ""
echo "Default login: admin@example.com / admin123"
