# CRM Project

A full-stack Customer Relationship Management application built with PHP, MySQL, React, and Vite. This project provides a simple yet polished dashboard for managing customer records, adding new leads, updating information, and viewing CRM statistics.

## ✨ Features

- Secure login flow with a demo admin account
- Dashboard with summary statistics for customers
- Customer list with search and status filtering
- Create, update, and delete customer records
- Responsive React UI with modern styling
- PHP backend with MySQL database integration

## 🛠️ Tech Stack

- Frontend: React, Vite, React Router, Axios
- Backend: PHP, PDO, MySQL
- Database: MySQL

## 📁 Project Structure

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

## 🚀 Getting Started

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

## 🔐 Demo Login

Use these credentials to test the app:

- Email: admin@crm.com
- Password: admin123

## ⚠️ Notes

- The backend uses the database name `crm_db` and the default MySQL credentials in [backend/config/db.php](backend/config/db.php).
- If your local MySQL credentials differ, update the values in the configuration file.

## 📄 License

This project is intended for learning and personal development purposes.
