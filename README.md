# Task Manager API

## 📘 Overview

The **Task Manager API** is a simple RESTful backend built using **Node.js** and **Express.js**. It allows users to create, read, update, and delete tasks. 

Each task contains the following fields:

* `id`: Unique identifier
* `title`: Task title
* `description`: Task details
* `completed`: Boolean status


This project is ideal for learning about REST API design, Express.js fundamentals, and input validation.

---

## ⚙️ Setup Instructions

### 1. Clone the repository

```bash
git clone <your-repo-url>
cd <project-folder>
```

### 2. Install dependencies

```bash
npm install
```

### 3. Start the server

```bash
node server.js
```

Or using nodemon:

```bash
nodemon server.js
```

### 4. Server will run on

```
http://localhost:3000
```

---

# 🛠️ API Endpoints Documentation

Below is a complete description of all API routes and how to test them.

---

## 📍 GET /tasks

Retrieve all tasks.

### Optional Query Parameters

| Parameter   | Description                       | Example                                 |
| ----------- | --------------------------------- | --------------------------------------- |
| `completed` | Filter tasks by completion status | `/tasks?completed=true`                 |
| `sort`      | Sort by creation date             | `/tasks?sort=asc` or `/tasks?sort=desc` |

### Example Requests

```
GET http://localhost:3000/tasks
GET http://localhost:3000/tasks/id
```

---

## 📍 GET /tasks/:id

Retrieve a task by ID.

### Example

```
GET http://localhost:3000/tasks/3
```

### Responses

* **200** → Task found
* **404** → Task not found

---

## 📍 POST /tasks

Create a new task.

### Required Body Fields

```json
{
  "title": "New Task",
  "description": "Task details",
  "completed": false,
  "priority": "medium"
}
```

### Example cURL

```bash
curl -X POST http://localhost:3000/tasks \
-H "Content-Type: application/json" \
-d '{"title":"Learn Node","description":"REST API","completed":false,"priority":"high"}'
```

### Validation Errors

* Missing title/description → **400**
* `completed` not boolean → **400**
* `priority` not `low`, `medium`, `high` → **400**

---

## 📍 PUT /tasks/:id

Update an existing task.

### Required Body Fields

```json
{
  "title": "Updated Task",
  "description": "Updated description",
  "completed": true,
  "priority": "low"
}
```

### Example

```
PUT http://localhost:3000/tasks/5
```

### Validation

* Invalid data → **400**
* Task not found → **404**

---

## 📍 DELETE /tasks/:id

Delete a task by ID.

### Example

```
DELETE http://localhost:3000/tasks/4
```

### Responses

* **200** → Task deleted
* **404** → Task not found

---

## 📍 GET /tasks/priority/:level

Retrieve tasks by priority.

### Allowed Priority Levels

* `low`
* `medium`
* `high`

### Example

```
GET http://localhost:3000/tasks/priority/high
```

### Errors

* Invalid priority level → **400**

---

# 🧪 Testing the API

You can test using any of the following:

### ✔ Postman

* Set request type (GET/POST/PUT/DELETE)
* Set Body → `raw` → JSON
* Add `Content-Type: application/json`

### ✔ Thunder Client (VS Code Extension)

Lightweight and easy for local testing.

### ✔ cURL

Example:

```bash
curl http://localhost:3000/tasks
```

### ✔ Automated Tests

If a test suite is included:

```bash
npm test
```

---


