# EventHive

**EventHive** is a scalable, modular backend platform for managing community events, ticket reservations with seat-count inventory, and role-based event organization. It supports role-based access control (Attendee and Organizer), secure JWT authentication, and database-level seat availability constraints to prevent overbooking. Built with **Node.js**, **Express.js**, **TypeScript**, and **PostgreSQL**.

## Live Deployment & Links

- **Live API / App URL:** [https://event-hive-steel-alpha.vercel.app/](https://event-hive-steel-alpha.vercel.app)
- **Interview / Walkthrough Video:** [https://your-video-link.com](https://your-video-link.com)

---

## Setup Instructions

### 1. Clone the repository

```bash
git clone https://github.com/kalidashodekare14/EventHive.git
cd EventHive
npm run install

```

## Environment Variables (`.env.example`)

Create a `.env` file in the root directory and configure the following environment variables (refer to `.env.example`):

```env
PORT=5000
DATABASE_URL=postgresql://username:password@localhost:5432/database_name
JWT_SECRET=your_jwt_secret_key
JWT_EXPIRES_IN=7d
```

## API Endpoint Documentation

**Base URL:** `https://event-hive-steel-alpha.vercel.app/api/v1`

### 1. Authentication

#### Register User

- **Endpoint:** `POST /auth/signup`
- **Access:** Public
- **Request Body:**

```json
{
  "name": "Kevin Claxton",
  "email": "kevin@eventhive.com",
  "password": "anthony123",
  "role": "organizer"
}
```

- ** Success Response: (201 Created) **

```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "id": 7,
    "name": "Kevin Claxton",
    "email": "kevin@eventhive.com",
    "role": "organizer",
    "created_at": "2026-12-02T00:50:29.750Z",
    "updated_at": "2026-12-02T00:50:29.750Z"
  }
}
```

#### Login User

- **Endpoint:** `POST /auth/login`
- **Access:** Public
- **Request Body:**

```json
{
  "email": "kevin@eventhive.com",
  "password": "anthony123"
}
```

- ** Success Response: (200 Ok) **

```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6Nywicm9sZSI6Im9yZ2FuaXplciIsImlhdCI6MTc5NjE3MzE4NSwiZXhwIjoxNzk2Nzc3OTg1fQ.XFaZvbhWQm-EXhl60yQY2Fhl9i0OOiRDXXW-x6i7-gs",
    "user": {
      "id": 7,
      "name": "Kevin Claxton",
      "email": "kevin@eventhive.com",
      "role": "organizer"
    }
  }
}
```

### 2. Events Module

#### Create Event

- **Endpoint:** `POST /events`
- **Access:** Protected (organizer role only)
- **Headers:** Authorization: Bearer <JWT_TOKEN> (or Authorization: <JWT_TOKEN>)
- **Request Body:**

```json
{
  "title": "AI Agents & RAG Pipeline Engineering",
  "description": "Building production-grade retrieval-augmented generation systems with vector databases and tool calling.",
  "category": "tech",
  "date": "2027-01-03T04:00:00.000Z",
  "location": "Gulshan Avenue Digital Hub, Dhaka",
  "total_seats": 55,
  "price": 1900.0
}
```

- ** Success Response: (201 Created) **

```json
{
  "success": true,
  "message": "Event created successfully",
  "data": {
    "id": 7,
    "title": "AI Agents & RAG Pipeline Engineering",
    "description": "Building production-grade retrieval-augmented generation systems with vector databases and tool calling.",
    "category": "tech",
    "date": "2027-01-03T04:00:00.000Z",
    "location": "Gulshan Avenue Digital Hub, Dhaka",
    "total_seats": 55,
    "available_seats": 55,
    "price": "1900.00",
    "organizer_id": 4,
    "created_at": "2026-12-02T01:07:04.244Z",
    "updated_at": "2026-12-02T01:07:04.244Z"
  }
}
```

#### Get All Events (With Optional Search Query)

- **Endpoint:** `GET /events (or GET /events?search=Agents)`
- **Access:** Public
- **Success Response (200 OK):**

```json
{
  "success": true,
  "message": "Events retrieved successfully",
  "data": [
    {
      "id": 7,
      "title": "AI Agents & RAG Pipeline Engineering",
      "description": "Building production-grade retrieval-augmented generation systems with vector databases and tool calling.",
      "category": "tech",
      "date": "2027-01-03T04:00:00.000Z",
      "location": "Gulshan Avenue Digital Hub, Dhaka",
      "total_seats": 55,
      "available_seats": 55,
      "price": "1900.00",
      "organizer_id": 4,
      "created_at": "2026-12-02T01:07:04.244Z",
      "updated_at": "2026-12-02T01:07:04.244Z"
    },
    {
      "id": 6,
      "title": "WebSockets & Real-Time Collaboration Engines",
      "description": "Building low-latency multiplayer apps using Socket.io, CRDTs, and Redis Pub/Sub.",
      "category": "tech",
      "date": "2026-12-28T09:00:00.000Z",
      "location": "Mohakhali DOHS Innovation Hub, Dhaka",
      "total_seats": 50,
      "available_seats": 50,
      "price": "1450.00",
      "organizer_id": 4,
      "created_at": "2026-12-01T08:31:55.851Z",
      "updated_at": "2026-12-01T08:31:55.851Z"
    }
  ]
}
```

#### Get Single Event by ID

- **Endpoint:** `GET /events/:id`
- **Access:** Public
- **Success Response (200 OK):**

```json
{
  "success": true,
  "message": "Events retrieved successfully",
  "data": {
    "id": 7,
    "title": "AI Agents & RAG Pipeline Engineering",
    "description": "Building production-grade retrieval-augmented generation systems with vector databases and tool calling.",
    "category": "tech",
    "date": "2027-01-03T04:00:00.000Z",
    "location": "Gulshan Avenue Digital Hub, Dhaka",
    "total_seats": 55,
    "available_seats": 55,
    "price": "1900.00",
    "organizer_id": 4,
    "created_at": "2026-12-02T01:07:04.244Z",
    "updated_at": "2026-12-02T01:07:04.244Z",
    "organizer": {
      "id": 4,
      "name": "Stokes",
      "email": "stokes@eventhive.com"
    }
  }
}
```

#### Update Event

- **Endpoint:** `PATCH /events/:id`
- **Access:** Protected (organizer role who created the event; any other user gets 403)
- **Headers:** Authorization: Bearer <JWT_TOKEN> (or Authorization: <JWT_TOKEN>)
- **Request Body:**

```json
{
  "total_seats": 60,
  "price": 2000.00
}
```

- ** Success Response: (200 Ok) **

```json
{
    "success": true,
    "message": "Event updated successfully",
    "data": {
        "id": 7,
        "title": "AI Agents & RAG Pipeline Engineering",
        "description": "Building production-grade retrieval-augmented generation systems with vector databases and tool calling.",
        "category": "tech",
        "date": "2027-01-03T04:00:00.000Z",
        "location": "Gulshan Avenue Digital Hub, Dhaka",
        "total_seats": 60,
        "available_seats": 60,
        "price": "2000.00",
        "organizer_id": 4,
        "created_at": "2026-12-02T01:07:04.244Z",
        "updated_at": "2026-12-02T01:38:11.116Z"
    }
}
```

#### Delete Event

- **Endpoint:** `DELETE /events/:id`
- **Access:** Protected (organizer role who created the event)
- **Headers:** Authorization: Bearer <JWT_TOKEN> (or Authorization: <JWT_TOKEN>)
- **Success Response (200 OK):**

```json
{
    "success": true,
    "message": "Event deleted successfully",
    "data": null
}
```