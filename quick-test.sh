#!/bin/bash
echo "🧪 Running Taxonomy Service Tests"

cd backend
npm run test:unit
npm run test:integration
