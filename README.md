# CRM Project

A modern customer relationship management application built with PHP, MySQL, React, and Vite. It provides a simple dashboard for managing customers, adding new leads, editing records, and logging in securely.

## Features

- User authentication with a demo admin account
- Dashboard overview with customer statistics
- Customer listing with search and status filtering
- Add, edit, and delete customer records
- Clean and responsive UI built with React
- PHP backend with MySQL database integration

## Tech Stack

- Frontend: React, Vite, React Router, Axios
- Backend: PHP, PDO, MySQL
- Database: MySQL

## Project Structure

```text
crm-project/
├── backend/
│   ├── api/
│   ├── config/
│   └── index.php
├── frontend/
│   ├── src/
│   ├── package.json
│   └── vite.config.js
├── database.sql
└── README.md
```

## Getting Started

### 1. Database Setup

Import the SQL file into MySQL:

```bash
mysql -u root -p < database.sql
```

If you use XAMPP or WAMP, you can also import the file through phpMyAdmin.

### 2. Backend Setup

Start the PHP server from the backend folder:

```bash
cd backend
php -S localhost:8000
```

The API will be available at:

- http://localhost:8000/
- http://localhost:8000/api/login.php

### 3. Frontend Setup

Install dependencies and start the React app:

```bash
cd frontend
npm install
npm run dev
```

Then open:

- http://localhost:5173

## Demo Login

Use these credentials to test the app:

- Email: admin@crm.com
- Password: admin123

## Notes

- The backend uses the database name `crm_db` and the default MySQL credentials in [backend/config/db.php](backend/config/db.php).
- If your local MySQL credentials differ, update the values in the configuration file.

## License

This project is open for learning and personal development purposes.
