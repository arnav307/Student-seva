# Student Seva

Full-stack web application built with **Django + Django REST Framework**, **PostgreSQL**, and **React (Vite)**.

## Project Structure

```text
student-seva/
├── .gitignore
├── README.md
├── backend/
│   ├── .venv/
│   ├── manage.py
│   ├── requirements.txt
│   ├── .env.example
│   ├── config/
│   └── api/
└── frontend/
    ├── public/
    ├── src/
    │   ├── components/
    │   ├── pages/
    │   └── services/
    ├── package.json
    └── vite.config.js
```

## Setup

### 1. PostgreSQL Database
Create a PostgreSQL database (for example `student_seva`):
```sql
CREATE DATABASE student_seva;
```
Copy `backend/.env.example` to `backend/.env` and update your PostgreSQL credentials (`DB_NAME`, `DB_USER`, `DB_PASSWORD`, `DB_HOST`, `DB_PORT`).

### 2. Backend (Django + DRF)
```powershell
cd backend
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
```

### 3. Frontend (React + Vite)
```powershell
cd frontend
npm install
npm run dev
```
