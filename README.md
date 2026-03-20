# Bunker Delivery Tracker

A full-stack web application for managing and monitoring marine fuel (bunker) deliveries — featuring real-time tracking, an interactive map view, delivery management, and analytics.

> Optimized for desktop use to provide the best experience with maps and detailed analytics.

---

## Features

- **Delivery Management** — Create, update, and delete fuel delivery records
- **Real-Time Tracking** — Monitor delivery status from scheduled to completion
- **Interactive Map** — Visualize vessel and delivery locations (port or at sea)
- **Analytics Dashboard** — Stats on fuel distribution and delivery trends
- **Filtering** — Filter deliveries by vessel name, fuel type, or status

---

## Tech Stack

| Layer | Technologies |
|-------|-------------|
| Frontend | React, TypeScript, Material-UI, Framer Motion |
| Backend | .NET Core 8, ASP.NET Core, Entity Framework, C# |
| Database | SQL Server |
| DevOps | Docker, Docker Compose |

---

## Data Model

**Delivery**
| Field | Type | Description |
|-------|------|-------------|
| `Id` | int | Unique identifier |
| `VesselName` | string | Name of the vessel |
| `FuelType` | string | Type of bunker fuel |
| `Quantity` | string | Amount of fuel |
| `Status` | enum | `Scheduled` / `InProgress` / `Completed` |
| `DeliveryTime` | DateTime | Scheduled or actual delivery time |
| `CurrentLocation` | Location? | Optional GPS location (name, lat, lng, type) |

**Location Types:** `Port` / `Sea`

---

## API Endpoints

Base URL: `http://localhost:5000/api/delivery`

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/` | List all deliveries (supports `?vesselName=`, `?fuelType=`, `?status=` filters) |
| `GET` | `/{id}` | Get a delivery by ID |
| `POST` | `/` | Create a new delivery |
| `PUT` | `/{id}` | Update an existing delivery |
| `DELETE` | `/{id}` | Delete a delivery |

---

## Prerequisites

- [Node.js 18+](https://nodejs.org/)
- [.NET Core SDK 8.0](https://dotnet.microsoft.com/download)
- [Docker](https://www.docker.com/) *(optional)*

---

## Getting Started

### Option 1 — Docker (recommended)

```bash
git clone https://github.com/Iakwvos/Bunker-Delivery-Tracker.git
cd Bunker-Delivery-Tracker
docker-compose up --build
```

| Service | URL |
|---------|-----|
| Frontend | http://localhost |
| Backend API | http://localhost:5000 |

---

### Option 2 — Run Locally

**1. Start the Backend**
```bash
cd BunkerDeliveryAPI
dotnet restore
dotnet run
```

**2. Start the Frontend**
```bash
cd BunkerDeliveryApp
npm install
npm run dev
```

---

## Project Structure

```
Bunker-Delivery-Tracker/
├── BunkerDeliveryAPI/          # .NET Core 8 backend
│   ├── Controllers/            # REST API controllers
│   ├── Models/                 # Data models (Delivery, Location)
│   ├── Services/               # Business logic layer
│   ├── Program.cs              # App entry point
│   └── Dockerfile
├── BunkerDeliveryApp/          # React frontend
│   └── src/
│       ├── components/         # UI components (Map, DeliveryList, etc.)
│       ├── services/           # API client services
│       ├── hooks/              # Custom React hooks
│       └── data/               # Static/seed data
├── docker-compose.yml
└── README.md
```

---

## Developer

**Jake Yunkee** — Full-Stack Developer
Athens, Greece
retail.ecom.management@gmail.com
