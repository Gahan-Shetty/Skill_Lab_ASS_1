# 🎓 Student Management REST API

A RESTful API built with **Node.js built-in `http` module** — no Express, no external frameworks.

---

## 🚀 Getting Started

```bash
# Clone the repo
git clone <your-repo-url>
cd student-management-api

# Run the server
node server.js
```

Server starts at: `http://localhost:3000`

---

## 📁 Project Structure (MVC)

```
student-management-api/
├── server.js                  # Entry point
├── routes/
│   └── studentRoutes.js       # URL routing
├── controllers/
│   └── studentController.js   # Business logic
├── models/
│   └── studentModel.js        # Data access + validation
├── middleware/
│   └── parser.js              # Body + query parser
├── data/
│   └── students.json          # Persistent data store
└── package.json
```

---

## 📦 Student Data Model

```json
{
  "id": "auto-generated",
  "name": "string",
  "email": "valid email",
  "course": "string",
  "year": "number (1–4)",
  "createdAt": "ISO timestamp",
  "updatedAt": "ISO timestamp"
}
```

---

## 📡 API Endpoints

### Create a Student
```
POST /students
Content-Type: application/json

{
  "name": "Priya Sharma",
  "email": "priya@example.com",
  "course": "Computer Science",
  "year": 2
}
```

### Get All Students
```
GET /students
GET /students?page=1&limit=5
GET /students?year=3
GET /students?course=Computer
GET /students?name=Priya
```

### Get Student by ID
```
GET /students/:id
```

### Update a Student
```
PUT /students/:id
Content-Type: application/json

{
  "name": "Priya Sharma",
  "email": "priya@example.com",
  "course": "Data Science",
  "year": 3
}
```

### Delete a Student
```
DELETE /students/:id
```

---

## ✅ Response Format

**Success:**
```json
{
  "success": true,
  "data": { ... }
}
```

**Error:**
```json
{
  "success": false,
  "message": "Error description"
}
```

**Paginated list:**
```json
{
  "success": true,
  "total": 20,
  "page": 1,
  "limit": 5,
  "totalPages": 4,
  "data": [ ... ]
}
```

---

## 🔒 Validation Rules

| Field   | Rule                          |
|---------|-------------------------------|
| name    | Required, non-empty string    |
| email   | Required, valid email format  |
| course  | Required, non-empty string    |
| year    | Required, integer 1–4         |

---

## 🎁 Bonus Features

- ✅ JSON file persistence (`data/students.json`)
- ✅ Pagination (`?page=1&limit=5`)
- ✅ Query filtering (`?year=3`, `?course=CS`, `?name=Priya`)
- ✅ MVC folder structure
- ✅ `createdAt` and `updatedAt` timestamps
- ✅ Duplicate email detection
- ✅ Method not allowed (405) responses

---

## 🧪 Testing with Postman

Import the following into Postman and test each route:
1. `POST /students` — create a few students
2. `GET /students` — verify the list
3. `GET /students?year=2&page=1&limit=2` — test filtering + pagination
4. `GET /students/:id` — use an ID from step 1
5. `PUT /students/:id` — update that student
6. `DELETE /students/:id` — delete and verify
