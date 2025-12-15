@echo off
echo Starting ngrok tunnels...
echo.
echo Make sure you have:
echo 1. Copied ngrok.yml.example to ngrok.yml
echo 2. Added your ngrok authtoken to ngrok.yml
echo 3. Backend is running on port 8000
echo 4. Frontend is running on port 3000
echo.
pause

ngrok start --all --config ngrok.yml

