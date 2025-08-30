#!/bin/bash
echo "🚀 Starting Taxonomy Service Development Environment"

# Start dependencies
docker-compose up -d

# Wait and start service
sleep 5
cd backend && npm run start:dev
