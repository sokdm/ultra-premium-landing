#!/bin/bash

echo "🚀 Preparing for Render deployment..."

# Build frontend
cd frontend
npm install
npm run build
cd ..

# Create production bundle
mkdir -p deploy
cp -r backend deploy/
cp -r frontend/dist deploy/public
cp Dockerfile.render deploy/Dockerfile

echo "✅ Build complete!"
echo ""
echo "To deploy to Render:"
echo "1. Create new Web Service on Render"
echo "2. Connect your GitHub repo"
echo "3. Use Dockerfile.render as the build method"
echo "4. Set environment variables in Render dashboard"
echo ""
echo "Or use render.yaml for blueprint deployment:"
echo "1. Push render.yaml to repo root"
echo "2. Use 'Blueprint' option in Render dashboard"
