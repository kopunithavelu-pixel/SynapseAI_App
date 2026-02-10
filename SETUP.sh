#!/bin/bash
# Setup Script for Synapse AI Prototype

echo "🚀 Setting up Synapse AI project structure..."

# Create proper folder structure
mkdir -p src/app/screens
mkdir -p src/app/components/ui
mkdir -p src/app/components/figma
mkdir -p src/shared/data
mkdir -p src/styles

echo "✅ Folders created"

# Move files to correct locations
echo "📦 Moving files to correct locations..."

# Move screen files
mv Analytics.tsx src/app/screens/ 2>/dev/null
mv AppointmentsList.tsx src/app/screens/ 2>/dev/null
mv DoctorDashboard.tsx src/app/screens/ 2>/dev/null
mv DoctorLogin.tsx src/app/screens/ 2>/dev/null
mv IntegrationArchitecture.tsx src/app/screens/ 2>/dev/null
mv PatientBrief.tsx src/app/screens/ 2>/dev/null
mv PatientHome.tsx src/app/screens/ 2>/dev/null
mv PatientLogin.tsx src/app/screens/ 2>/dev/null
mv PatientSignup.tsx src/app/screens/ 2>/dev/null
mv SymptomInput.tsx src/app/screens/ 2>/dev/null
mv Welcome.tsx src/app/screens/ 2>/dev/null

# Move data file
mv mockData.ts src/shared/data/ 2>/dev/null

# Move routes
mv routes.ts src/app/ 2>/dev/null

echo "✅ Files organized"
echo ""
echo "⚠️  IMPORTANT: You still need to download the COMPLETE project folder!"
echo ""
echo "Please go back to Claude and ask:"
echo '"Can you create a ZIP file of the entire synapse-final folder for me to download?"'
echo ""
echo "The individual files are missing:"
echo "  - src/app/App.tsx"
echo "  - src/main.tsx"
echo "  - src/styles/index.css"
echo "  - All UI components"
echo "  - And many more..."
