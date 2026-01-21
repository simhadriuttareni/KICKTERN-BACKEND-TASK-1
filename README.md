
# KICKTERN Backend Task – 1

A Node.js + Express backend application implementing **User Authentication** and **Task Management** with secure **JWT-based authorization**.

---

## 🚀 Tech Stack

- Node.js
- Express.js
- PostgreSQL
- JWT Authentication
- bcryptjs
- dotenv
- Postman (for API testing)

---

## 📁 Project Structure

KICKTERN-BACKEND-TASK-1/
├── src/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── authController.js
│   │   └── taskController.js
│   ├── middleware/
│   │   └── authMiddleware.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   └── taskRoutes.js
│   └── server.js
├── postman_collection.json
├── .env.example
├── .gitignore
├── package.json
└── README.md

---

## 🔐 Authentication APIs

| Method | Endpoint | Description |
|------|--------|------------|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Login user and receive JWT |

---

## 📝 Task APIs (Protected)

Authentication is handled using **JWT** and verified via a **custom Express middleware**.

| Method | Endpoint | Description |
|------|--------|------------|
| POST | `/api/tasks` | Create a new task |
| GET | `/api/tasks` | Get all tasks |
| PUT | `/api/tasks/:id` | Update a task |
| DELETE | `/api/tasks/:id` | Delete a task |

> All task routes require the header:  
> `Authorization: Bearer <JWT_TOKEN>`

---

## ⚙️ Setup Instructions

> Ensure **PostgreSQL** is installed and running before starting the server.

### 1️⃣ Clone the repository

```bash
git clone https://github.com/simhadriuttareni/KICKTERN-BACKEND-TASK-1.git
cd KICKTERN-BACKEND-TASK-1
````

### 🔧 2️⃣ Install dependencies

```bash
npm install
```

### 🔐 3️⃣ Environment variables

Create a `.env` file using `.env.example`:

```env
PORT=5000
DATABASE_URL=postgresql://username:password@localhost:5432/database_name
JWT_SECRET=your_secret_key
```

### ▶️ 4️⃣ Run the server

```bash
npm run dev
```

Server will start at:

```
http://localhost:5000
```

---

## 🧪 API Testing

* Import `postman_collection.json` into Postman
* Test APIs in this order:

  * Register
  * Login
  * Create Task
  * Get Tasks
  * Update Task
  * Delete Task

---

## ✅ Task Completion Summary

* JWT-based authentication implemented
* Protected CRUD APIs for tasks
* PostgreSQL database integration
* Clean and modular folder structure
* Postman collection included

---

## 👤 Author

**Simhadri Uttareni**
Backend Developer

