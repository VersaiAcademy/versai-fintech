@echo off
echo 🚀 Starting Payment Gateway Services...
echo.

echo 📋 Starting Backend Server...
start "Payment Backend" cmd /k "cd payment-backend && npm start"

echo ⏳ Waiting for backend to start...
timeout /t 3 /nobreak > nul

echo 🌐 Starting Frontend Server...
start "Payment Frontend" cmd /k "cd payment-intent && npm run dev"

echo.
echo ✅ Both services are starting...
echo 📱 Frontend: http://localhost:3000
echo 🔧 Backend: http://localhost:3001
echo 🏥 Health Check: http://localhost:3001/health
echo.
echo Press any key to run the test script...
pause > nul

echo 🧪 Running Payment Gateway Test...
node test-payment.js

echo.
echo Press any key to exit...
pause > nul
