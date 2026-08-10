# Employee Task Management System

A full-stack Employee Task Management System built with the MERN stack and TypeScript. The application provides role-based access for **Admins** and **Employees**, allowing administrators to manage employees and tasks while employees can view and update their assigned tasks.

## 🚀 Features

### Authentication & Authorization

* User registration and login
* JWT-based authentication
* Password hashing using bcrypt
* Role-based access control
* Protected routes
* Admin and Employee roles

### Admin Features

* Admin dashboard
* View dashboard statistics
* Create and manage employees
* Update employee information
* Delete employees
* Create tasks
* Assign tasks to employees
* Update tasks
* Delete tasks
* View task status and progress

### Employee Features

* Employee dashboard
* View assigned tasks
* View task details
* Update task status
* Track assigned work

## 🛠️ Tech Stack

### Frontend

* React.js
* TypeScript
* Vite
* Tailwind CSS
* React Router
* Redux Toolkit
* Axios

### Backend

* Node.js
* Express.js
* TypeScript
* JWT
* bcrypt
* REST APIs

### Database

* MongoDB
* Mongoose

### DevOps / Deployment

* Docker
* Docker Compose
* Nginx

## 📁 Project Structure

```text
employee-task-management/
│
├── client/                    # React frontend
│   ├── src/
│   │   ├── api/
│   │   ├── app/
│   │   ├── components/
│   │   ├── features/
│   │   ├── pages/
│   │   └── types/
│   ├── Dockerfile
│   ├── nginx.conf
│   └── package.json
│
├── server/                    # Node.js backend
│   ├── src/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── utils/
│   │   └── server.ts
│   ├── Dockerfile
│   └── package.json
│
├── docker-compose.yml
└── README.md
```

## 🔐 Environment Variables

Create a `.env` file in the backend/server directory.

```env
PORT=5000
MONGO_URI=mongodb://mongodb:27017/employee-task-management
JWT_SECRET=your_jwt_secret
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:5173
```

> Never commit your actual `.env` file or JWT secret to GitHub.

## ▶️ Running the Project Locally

### Prerequisites

Make sure you have installed:

* Node.js 20+
* npm
* MongoDB
* Git

### 1. Clone the Repository

```bash
git clone <your-github-repository-url>

cd employee-task-management
```

### 2. Install Backend Dependencies

```bash
cd server
npm install
```

### 3. Install Frontend Dependencies

```bash
cd ../client
npm install
```

### 4. Start Backend

```bash
cd server
npm run dev
```

### 5. Start Frontend

```bash
cd client
npm run dev
```

The frontend will be available at:

```text
http://localhost:5173
```

The backend will run on:

```text
http://localhost:5000
```

## 🐳 Running with Docker

The application is configured to run using Docker Compose.

From the project root:

```bash
docker compose up --build
```

This starts:

* React frontend
* Node.js/Express backend
* MongoDB database
* Nginx web server

Open the application at:

```text
http://localhost:5173
```

To stop the containers:

```bash
docker compose down
```

## 🔌 API Endpoints

### Authentication

| Method | Endpoint             | Description     |
| ------ | -------------------- | --------------- |
| POST   | `/api/auth/register` | Register a user |
| POST   | `/api/auth/login`    | Login user      |

### Users / Employees

| Method | Endpoint         | Description     |
| ------ | ---------------- | --------------- |
| GET    | `/api/users`     | Get employees   |
| POST   | `/api/users`     | Create employee |
| PUT    | `/api/users/:id` | Update employee |
| DELETE | `/api/users/:id` | Delete employee |

### Tasks

| Method | Endpoint                       | Description                   |
| ------ | ------------------------------ | ----------------------------- |
| GET    | `/api/tasks`                   | Get tasks                     |
| POST   | `/api/tasks`                   | Create task                   |
| PUT    | `/api/tasks/:id`               | Update task                   |
| DELETE | `/api/tasks/:id`               | Delete task                   |
| GET    | `/api/employee/tasks/my-tasks` | Get employee's assigned tasks |

### Dashboard

| Method | Endpoint               | Description              |
| ------ | ---------------------- | ------------------------ |
| GET    | `/api/dashboard/stats` | Get dashboard statistics |

## 🔒 Security

The application implements:

* JWT authentication
* Password hashing with bcrypt
* Protected API routes
* Role-based authorization
* Backend request validation
* Environment variables for sensitive configuration
* CORS configuration

## 📊 User Roles

### Admin

Admin users can:

* Manage employees
* Create and assign tasks
* Update tasks
* Delete tasks
* View dashboard statistics

### Employee

Employees can:

* View assigned tasks
* Check task details
* Update task status

## 🧪 Build

### Frontend

```bash
cd client
npm run build
```

### Backend

```bash
cd server
npm run build
```

Both frontend and backend builds should complete successfully.

## 🐳 Docker Services

The Docker Compose setup contains three services:

```text
Frontend → Nginx
             ↓
Backend → Express / Node.js
             ↓
          MongoDB
```

The frontend is built using Vite and served through Nginx in the production container.

## 📱 Responsive Design

The application UI is designed to work across:

* Desktop
* Laptop
* Tablet
* Mobile devices

## 🎯 Project Objective

The main objective of this project is to provide a simple and secure platform where administrators can manage employees and assign tasks, while employees can efficiently track and update their assigned work.

## 👨‍💻 Author

**Subham Gupta**

Full Stack Developer | MERN Stack | TypeScript

## 📄 License

This project is created for educational and assessment purposes.
