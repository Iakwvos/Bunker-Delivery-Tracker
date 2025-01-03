# Start the frontend
Start-Process -NoNewWindow powershell -ArgumentList "npm run dev"

# Start the backend
cd ../BunkerDeliveryAPI
dotnet run 