# Student Management System

Full-stack application with Node.js + PostgreSQL + React + Vite + Tailwind CSS

## Setup

### Database
```sql
CREATE DATABASE student_db;
```
Then connect to student_db and run `backend/schema.sql`

### Backend
```bash
cd backend
npm install
npm run dev
```
Runs on `http://localhost:5000`

### Frontend
```bash
cd frontend
npm install
npm run dev
```
Runs on `http://localhost:3000`

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/students` | Get all students (paginated) |
| GET | `/api/students/:id` | Get one student |
| POST | `/api/students` | Create student |
| PUT | `/api/students/:id` | Update student |
| DELETE | `/api/students/:id` | Delete student |

## Build

```bash
cd frontend
npm run build
```
