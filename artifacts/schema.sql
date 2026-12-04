-- MySQL 8+ schema for Wedding Event Manager
CREATE DATABASE IF NOT EXISTS wedding_event_manager CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE wedding_event_manager;

CREATE TABLE users (
  id VARCHAR(20) PRIMARY KEY,
  name VARCHAR(120) NOT NULL,
  email VARCHAR(180) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  role ENUM('customer','admin','vendor') NOT NULL,
  phone VARCHAR(20),
  vendor_id VARCHAR(20) NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE vendors (
  id VARCHAR(20) PRIMARY KEY,
  name VARCHAR(160) NOT NULL,
  category VARCHAR(60) NOT NULL,
  email VARCHAR(180),
  phone VARCHAR(20),
  status ENUM('Active','Inactive') DEFAULT 'Active',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE services (
  id VARCHAR(20) PRIMARY KEY,
  vendor_id VARCHAR(20) NOT NULL,
  name VARCHAR(180) NOT NULL,
  category ENUM('Decor','Catering','Photography','CCTV','Invitations') NOT NULL,
  price DECIMAL(12,2) NOT NULL,
  unit ENUM('package','per plate','per card') DEFAULT 'package',
  description TEXT,
  active TINYINT(1) DEFAULT 1,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (vendor_id) REFERENCES vendors(id) ON DELETE CASCADE
);

CREATE TABLE bookings (
  id VARCHAR(20) PRIMARY KEY,
  customer_id VARCHAR(20) NOT NULL,
  event_date DATE NOT NULL,
  venue VARCHAR(255) NOT NULL,
  guests INT NOT NULL DEFAULT 0,
  status ENUM('Pending','Confirmed','Completed','Cancelled') DEFAULT 'Pending',
  notes TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (customer_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE TABLE booking_items (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  booking_id VARCHAR(20) NOT NULL,
  service_id VARCHAR(20) NOT NULL,
  quantity INT NOT NULL DEFAULT 1,
  unit_price DECIMAL(12,2) NOT NULL,
  FOREIGN KEY (booking_id) REFERENCES bookings(id) ON DELETE CASCADE,
  FOREIGN KEY (service_id) REFERENCES services(id) ON DELETE RESTRICT
);

CREATE TABLE payments (
  id VARCHAR(20) PRIMARY KEY,
  booking_id VARCHAR(20) NOT NULL,
  payment_date DATE NOT NULL,
  payment_type ENUM('Advance','Milestone','Vendor Payment','Final Payment','Refund') NOT NULL,
  method ENUM('UPI','Bank Transfer','Cash','Card','Cheque') NOT NULL,
  amount DECIMAL(12,2) NOT NULL,
  note TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (booking_id) REFERENCES bookings(id) ON DELETE CASCADE
);

CREATE TABLE checklist_tasks (
  id VARCHAR(20) PRIMARY KEY,
  booking_id VARCHAR(20) NOT NULL,
  title VARCHAR(255) NOT NULL,
  due_date DATE NULL,
  completed TINYINT(1) DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (booking_id) REFERENCES bookings(id) ON DELETE CASCADE
);

CREATE TABLE seating_tables (
  id VARCHAR(20) PRIMARY KEY,
  booking_id VARCHAR(20) NOT NULL,
  name VARCHAR(120) NOT NULL,
  capacity INT NOT NULL DEFAULT 10,
  FOREIGN KEY (booking_id) REFERENCES bookings(id) ON DELETE CASCADE
);

CREATE TABLE seating_guests (
  id VARCHAR(20) PRIMARY KEY,
  booking_id VARCHAR(20) NOT NULL,
  name VARCHAR(160) NOT NULL,
  table_id VARCHAR(20) NULL,
  FOREIGN KEY (booking_id) REFERENCES bookings(id) ON DELETE CASCADE,
  FOREIGN KEY (table_id) REFERENCES seating_tables(id) ON DELETE SET NULL
);

CREATE TABLE vendor_availability (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  vendor_id VARCHAR(20) NOT NULL,
  available_date DATE NOT NULL,
  status ENUM('Available','Booked','Blocked') DEFAULT 'Available',
  UNIQUE KEY vendor_date (vendor_id, available_date),
  FOREIGN KEY (vendor_id) REFERENCES vendors(id) ON DELETE CASCADE
);

CREATE INDEX idx_bookings_customer ON bookings(customer_id);
CREATE INDEX idx_bookings_date ON bookings(event_date);
CREATE INDEX idx_payments_booking ON payments(booking_id);
CREATE INDEX idx_services_vendor ON services(vendor_id);
CREATE INDEX idx_services_category ON services(category);
