-- ============================================
-- CRM Database Setup
-- Run this SQL in your MySQL client (phpMyAdmin, MySQL Workbench, etc.)
-- ============================================

-- Step 1: Create the database
CREATE DATABASE IF NOT EXISTS crm_db;
USE crm_db;

-- Step 2: Create the 'users' table (for login/auth)
CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(100) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Step 3: Create the 'customers' table (main CRM data)
CREATE TABLE IF NOT EXISTS customers (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(100) NOT NULL,
  phone VARCHAR(20) DEFAULT '',
  company VARCHAR(100) DEFAULT '',
  status ENUM('active', 'inactive', 'lead') DEFAULT 'active',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Step 4: Insert a default admin user
-- Password: admin123 (hashed via PHP password_hash — see backend/config/db.php)
-- The backend auto-seeds this user on first run, so this INSERT is optional.

-- Step 5: Insert some sample customers for testing
INSERT INTO customers (name, email, phone, company, status) VALUES
('Ali Khan',       'ali@example.com',    '0300-1234567', 'TechVista',     'active'),
('Sara Ahmed',     'sara@example.com',   '0311-9876543', 'DesignHub',     'active'),
('Hassan Raza',    'hassan@example.com',  '0321-5551234', 'CodeCraft',     'lead'),
('Fatima Noor',    'fatima@example.com',  '0333-4445556', 'DataFlow',      'active'),
('Omar Malik',     'omar@example.com',    '0345-7778889', 'CloudNine',     'inactive'),
('Ayesha Tariq',   'ayesha@example.com',  '0312-1112223', 'PixelPerfect',  'lead'),
('Bilal Sheikh',   'bilal@example.com',   '0300-3334445', 'WebWorks',      'active'),
('Zainab Hussain', 'zainab@example.com',  '0321-6667778', 'AppForge',      'inactive');
