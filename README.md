##  Scalable Web App with Authentication & Dashboard

A full-stack web application built as part of the Frontend Developer Task, implementing secure authentication, protected routes, and a CRUD-enabled dashboard using a scalable architecture.

### Tech Stack

Frontend

React (Vite)

React Router

Context API (Auth state)

Modern CSS (custom dark UI)

JWT stored in localStorage

Backend

Node.js

Express.js

MongoDB Atlas

Mongoose

JWT Authentication

bcrypt password hashing

Centralized error handling

## Features
🔐 Authentication

User Registration

User Login

JWT-based authentication

Password hashing using bcrypt

Protected routes

Logout flow

## Profile

Fetch authenticated user profile

Secure /user/profile endpoint

📋 Dashboard

View profile details

Create tasks

Edit tasks

Delete tasks

Search tasks

Filter tasks by status (OPEN / DONE)

Loading states

Empty state UI

Responsive design


## 🏗 Architecture Overview

Frontend → Backend API → MongoDB Atlas

### Backend Structure

backend/
 ├── config/
 ├── controllers/
 ├── middleware/
 ├── models/
 ├── routes/
 ├── validators/
 ├── app.js
 ├── server.js
 └── .env.example



## Frontend Structure


frontend/
 ├── src/
 │    ├── api/
 │    ├── auth/
 │    ├── pages/
 │    ├── components/
 │    ├── styles/
 │    └── main.jsx
 └── .env.example


## 🔑 API Endpoints

### Auth
#### POST /auth/register

```json
{
  "name": "Ash",
  "email": "ash@test.com",
  "password": "secret123"
}
```

#### POST /auth/login

```json
{
  "email": "ash@test.com",
  "password": "secret123"
}
```


### User

## GET /user/profile (Protected)

Header:

Authorization: Bearer <token>

## Tasks(Protected)

### POST/Tasks

```json
{
  "title": "Task Title",
  "status": "OPEN"
}
```

#### GET /tasks?q=&status=

##### Query Parameters:

q → search by title

status → OPEN / DONE

### PUT /tasks/:id
#### DELETE /tasks/:id



### 🛡 Security Practices

Password hashing with bcrypt

JWT authentication middleware

Protected routes

Centralized error handler

Input validation

Role-ready schema (scalable for RBAC)

Environment variables for secrets


## ⚙️ Setup Instructions

### 1️⃣ Clone Repository

```bash
git clone <your-repo-link>
cd project-folder
```

### 2️⃣ Backend Setup

```bash
cd backend
npm install
```

### Create .env file:

```env
PORT=8080
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
JWT_EXPIRES_IN=1h
```

### Run backend:

```bash
npm run dev
```

### 3️⃣ Frontend Setup

```bash
cd frontend
npm install
```

### Create .env:

VITE_API_BASE=http://localhost:8080

### Run Frontend

```bash
npm run dev
```

#### frontend runs on :

http://localhost:5173


