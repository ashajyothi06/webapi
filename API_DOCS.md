# API Docs

Base URL: http://localhost:8080

## Auth
### POST /auth/register
Body:
{
  "name": "Ash",
  "email": "ash@test.com",
  "password": "secret123"
}
Response: { token, user }

### POST /auth/login
Body:
{
  "email": "ash@test.com",
  "password": "secret123"
}
Response: { token, user }

## User
### GET /user/profile (Protected)
Header:
Authorization: Bearer <token>
Response: { id, name, email, roles }

## Tasks (Protected)
### POST /tasks
Header: Authorization: Bearer <token>
Body: { "title": "Task title", "status": "OPEN" }
Response: created task

### GET /tasks?q=&status=
Header: Authorization: Bearer <token>
Query params:
- q: search by title
- status: OPEN | DONE
Response: [tasks]

### PUT /tasks/:id
Header: Authorization: Bearer <token>
Body: { "title": "...", "status": "DONE" }

### DELETE /tasks/:id
Header: Authorization: Bearer <token>
