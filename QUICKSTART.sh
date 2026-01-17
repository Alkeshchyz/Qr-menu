#!/bin/bash
# Quick Start Script for QR Menu System

echo "🍽️  Royal Cafe QR Menu System - Quick Start"
echo "=========================================="
echo ""

# Check if Python is installed
if ! command -v python &> /dev/null; then
    echo "❌ Python is not installed. Please install Python 3.7+ first."
    exit 1
fi

echo "✓ Python found"

# Navigate to backend
cd backend

# Check if virtual environment exists
if [ ! -d "venv" ]; then
    echo "📦 Creating virtual environment..."
    python -m venv venv
fi

# Activate virtual environment
echo "🔄 Activating virtual environment..."
source venv/bin/activate  # On Windows, use: venv\Scripts\activate

# Install dependencies
echo "📥 Installing dependencies..."
pip install -r requirements.txt

# Run Flask server
echo ""
echo "✅ Setup complete!"
echo ""
echo "🚀 Starting Flask server..."
echo "API will be available at: http://127.0.0.1:5000"
echo ""
echo "Next steps:"
echo "1. Open http://127.0.0.1:5000 in your browser (or open index.html)"
echo "2. Admin: http://127.0.0.1:5000/admin/login.html"
echo "3. Press CTRL+C to stop the server"
echo ""

python app.py
