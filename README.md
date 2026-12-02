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

- ** Success Response: (201 Created) **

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
