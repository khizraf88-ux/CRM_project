# 💼 Premium SaaS CRM (Customer Relationship Management)

A state-of-the-art, premium Full-Stack Customer Relationship Management (CRM) dashboard designed for modern SaaS platforms. Built using **React + Vite** for the frontend, **PHP** for the backend API, and **MySQL** for relational data persistence. 

This application features an elegant, Apple-inspired minimalist user interface with soft glassmorphism, responsive grids, and a cohesive Navy-Beige color palette, offering a smooth and intuitive CRM experience.

---

## 🎨 Design Philosophy & UX
- **Apple & Notion Inspired Aesthetics**: Clean layout with generous spacing, soft borders, and premium typography.
- **Glassmorphism**: Elegant transparent cards with subtle background blur and border gradients.
- **Micro-Animations**: Hover interactions, responsive transitions, and visual feedback for form submissions.
- **Dark Mode Compatibility**: Designed using soft, modern dark color tokens for ease of viewing.

---

## ✨ Features
1. **Secure Login Portal**: Professional login screen with administrative credentials verification.
2. **Interactive SaaS Dashboard**: Real-time summary metrics including:
   - *Total Connected Customers*
   - *Active Leads*
   - *Conversion Rates*
   - *Pending Operations*
3. **Robust Customer Management (CRUD)**:
   - **Create**: Add new customers with detailed profiles (Name, Email, Phone, Status, Company, Value).
   - **Read**: Dynamic list view with real-time search, status filtering, and details modal.
   - **Update**: Modal-based inline editing for existing records.
   - **Delete**: Secure deletion of customer records with confirmation prompts.
4. **Active Filtering & Search**: Instant client-side search across multiple fields (name, email, company).
5. **RESTful Backend API**: Lightweight and secure PHP endpoints handling JSON responses with standard HTTP status codes.

---

## 🛠️ Technologies Used

### Frontend
- **React.js (v18)**: Component-based UI library.
- **Vite**: Fast frontend build tool and dev server.
- **React Router Dom**: Dynamic client-side routing.
- **Axios**: HTTP client for API communication.
- **Vanilla CSS**: Styled using curated modern custom properties (CSS variables).

### Backend & Database
- **PHP (PDO)**: Clean, object-oriented API structure.
- **MySQL**: Relational database.
- **SQL Schema (`database.sql`)**: Ready-to-import database structure.

---

## 📁 Folder Structure

```text
crm-project/
├── backend/                  # PHP REST API Backend
│   ├── api/                  # API Endpoint Scripts
│   │   ├── create.php        # Create customer endpoint
│   │   ├── customers.php     # Fetch / Read customers endpoint
│   │   ├── delete.php        # Delete customer endpoint
│   │   ├── login.php         # Admin authentication endpoint
│   │   └── update.php        # Update customer details endpoint
│   ├── config/               # Configuration files
│   │   └── db.php            # PDO Database Connection setup
│   └── index.php             # Core entry point / router
├── frontend/                 # React Single Page Application (SPA)
│   ├── src/                  # React source files
│   │   ├── components/       # Reusable layout and UI elements
│   │   ├── pages/            # Page-view modules (Dashboard, Login, Customers, Profile)
│   │   ├── services/         # Axios API service integrations
│   │   ├── App.jsx           # Main React App routing component
│   │   ├── main.jsx          # Vite React entry point
│   │   └── styles.css        # Premium custom stylesheet with variables
│   ├── index.html            # Main HTML document template
│   ├── package.json          # Node dependencies and scripts
│   └── vite.config.js        # Vite configuration settings
├── database.sql              # MySQL database schema and initial data
├── .gitignore                # Git-ignored folders and keys list
└── README.md                 # Project documentation
```

---

## 🚀 Getting Started

### 1. Prerequisite Checks
Confirm that you have the following installed:
- **Git** (`git --version`)
- **Node.js** (v16 or higher) & **npm**
- **PHP** (v7.4 or higher)
- **MySQL** / **MariaDB** (via XAMPP, WAMP, or standalone)

---

### 2. Database Installation
1. Start your Apache and MySQL servers (e.g., in XAMPP Control Panel).
2. Open **phpMyAdmin** (`http://localhost/phpmyadmin`).
3. Create a new database named `crm_db`.
4. Import the `database.sql` file located in the root of this project:
   ```bash
   mysql -u root -p crm_db < database.sql
   ```
   *(Alternatively, copy paste the SQL code into phpMyAdmin's SQL tab and run it)*

---

### 3. Backend Setup
1. Open your terminal in the `backend/` directory.
2. Verify that the database configuration in `backend/config/db.php` matches your local MySQL username and password (default is root, empty password).
3. Start the PHP built-in server:
   ```bash
   cd backend
   php -S localhost:8000
   ```
   The backend API will run successfully at `http://localhost:8000`.

---

### 4. Frontend Setup
1. Open a new terminal in the `frontend/` directory.
2. Install the necessary NPM dependency packages:
   ```bash
   cd frontend
   npm install
   ```
3. Boot up the Vite local development server:
   ```bash
   npm run dev
   ```
4. Access the premium web UI in your browser at:
   `http://localhost:5173`

---

## 🔐 Administrative Credentials
Enter the following credentials on the login screen to access the full dashboard:
- **Email**: `admin@crm.com`
- **Password**: `admin123`

---

## 📈 Future Improvements
- [ ] **Role-Based Authentication**: Extend logins for multi-user levels (Admin, Editor, Sales Representative).
- [ ] **Lead Opportunity Pipeline**: Implement a drag-and-drop Kanban Board layout to track sales pipelines.
- [ ] **Data Export Capabilities**: Create CSV / PDF reports generation for CRM data.
- [ ] **Automated Reminders**: Introduce email notifications and webhook support.
- [ ] **Data Visualizations**: Build interactive dashboard widgets and line-charts (e.g., using Recharts).

---

## About This Project

This project was developed as part of my React learning journey. It helped me practice component-based architecture, routing, reusable UI components, form handling, responsive design, and Git/GitHub workflow.

My goal is to continue improving this CRM by adding advanced features such as lead management, analytics, authentication, task management, and reports.

---

## 👤 Author
- **Khizra Fatima**
- GitHub: [@khizraf88-ux](https://github.com/khizraf88-ux)
- Portfolio: https://khizraf88.github.io
