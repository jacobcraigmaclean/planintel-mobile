#!/bin/bash

echo "🧹 Cleaning up old Expo processes..."

# Kill all Expo and Metro processes
pkill -f "expo start" 2>/dev/null
pkill -f "react-native" 2>/dev/null
pkill -f "metro" 2>/dev/null

# Kill processes on common Expo ports
lsof -ti:8081,19000,19001,19002 | xargs kill -9 2>/dev/null

echo "✅ All Expo processes stopped"
sleep 2

echo "🧹 Clearing Expo cache..."
rm -rf .expo
rm -rf node_modules/.cache

echo "🚀 Starting Expo in ~/Desktop/planintel-mobile..."
cd ~/Desktop/planintel-mobile

export PATH="/opt/homebrew/bin:$PATH"

echo ""
echo "📱 Starting Metro bundler..."
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""

npx expo start --clear
