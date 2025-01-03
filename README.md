# Bunker Delivery Tracker

A modern web application for managing marine fuel deliveries, offering real-time tracking, comprehensive delivery management, and detailed analytics.

## Features

- Real-time delivery tracking
- Comprehensive delivery management
- Detailed analytics and statistics
- Interactive map view
- Fuel distribution monitoring
- Status tracking (Scheduled, In Progress, Completed)

## Tech Stack

### Frontend
- React
- TypeScript
- Material-UI
- Framer Motion

### Backend
- .NET Core 8
- C#
- Entity Framework
- ASP.NET Core
- SQL Server
- RESTful APIs

## Prerequisites

- Node.js 18+
- .NET Core SDK 8.0
- Docker (optional)

## Getting Started

### Running with Docker

1. Clone the repository:
```bash
git clone https://github.com/Iakwvos/Bunker-Delivery-Tracker.git
cd Bunker-Delivery-Tracker
```

2. Run with Docker Compose:
```bash
docker-compose up --build
```

The application will be available at:
- Frontend: http://localhost
- Backend API: http://localhost:5000

### Running Locally

1. Start the Backend:
```bash
cd BunkerDeliveryAPI
dotnet restore
dotnet run
```

2. Start the Frontend:
```bash
cd BunkerDeliveryApp
npm install
npm run dev
```

## Project Structure

```
├── BunkerDeliveryAPI/     # Backend .NET Core application
├── BunkerDeliveryApp/     # Frontend React application
├── docker-compose.yml     # Docker composition file
└── README.md             # Project documentation
```

## Developer

Jake Yunkee - Full-Stack Developer
- Email: retail.ecom.management@gmail.com
- Location: Athens, Greece
- Phone: +306981563865

## Notes

- This application is optimized for desktop use to provide the best experience with maps and detailed analytics.
- The project uses modern web technologies and follows best practices for both frontend and backend development. 