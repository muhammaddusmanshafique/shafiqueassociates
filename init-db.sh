#!/bin/bash

# Database Initialization Script
# This script creates the necessary tables in your Neon PostgreSQL database

echo "📦 Initializing PostgreSQL Database..."
echo ""

# Check if node is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js first."
    exit 1
fi

# Check if .env.local exists
if [ ! -f .env.local ]; then
    echo "❌ .env.local file not found!"
    exit 1
fi

# Check if DATABASE_URL exists in .env.local
if ! grep -q "DATABASE_URL" .env.local; then
    echo "❌ DATABASE_URL not found in .env.local"
    echo "Please add your DATABASE_URL to .env.local first"
    exit 1
fi

echo "✓ Environment check passed"
echo ""
echo "Running database initialization..."
echo ""

# Run the initialization script
node init-db.js

exit_code=$?

if [ $exit_code -eq 0 ]; then
    echo ""
    echo "🎉 Setup complete! You can now:"
    echo "  1. Start your dev server: npm run dev"
    echo "  2. Access admin panel: http://localhost:3000/admin"
    echo ""
else
    echo ""
    echo "❌ Setup failed. Please check the error messages above."
    echo ""
fi

exit $exit_code
