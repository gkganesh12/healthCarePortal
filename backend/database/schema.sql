
CREATE DATABASE IF NOT EXISTS health_management;
USE health_management;

CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(150) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  role ENUM('patient', 'doctor', 'admin') DEFAULT 'patient',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE resources (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(200) NOT NULL,
  description TEXT,
  link VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE messages (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NULL,
  name VARCHAR(100),
  email VARCHAR(150),
  message TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
);

-- Appointments table
CREATE TABLE appointments (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  doctor_name VARCHAR(100) NOT NULL,
  department VARCHAR(100) NOT NULL,
  appointment_date DATE NOT NULL,
  appointment_time TIME NOT NULL,
  reason TEXT,
  status ENUM('scheduled', 'confirmed', 'completed', 'cancelled') DEFAULT 'scheduled',
  notes TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Doctors table
CREATE TABLE doctors (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  department VARCHAR(100) NOT NULL,
  specialization VARCHAR(150),
  email VARCHAR(150),
  phone VARCHAR(20),
  available_days VARCHAR(50) DEFAULT 'Monday,Tuesday,Wednesday,Thursday,Friday',
  available_hours VARCHAR(50) DEFAULT '09:00-17:00',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insert sample doctors
INSERT INTO doctors (name, department, specialization, email, phone) VALUES
('Dr. Sarah Johnson', 'Cardiology', 'Heart Disease Specialist', 'sarah.johnson@hospital.com', '+1-555-0101'),
('Dr. Michael Chen', 'Neurology', 'Brain and Nervous System', 'michael.chen@hospital.com', '+1-555-0102'),
('Dr. Emily Davis', 'Pediatrics', 'Child Healthcare', 'emily.davis@hospital.com', '+1-555-0103'),
('Dr. Robert Wilson', 'Orthopedics', 'Bone and Joint Specialist', 'robert.wilson@hospital.com', '+1-555-0104'),
('Dr. Lisa Anderson', 'Dermatology', 'Skin Care Specialist', 'lisa.anderson@hospital.com', '+1-555-0105'),
('Dr. James Brown', 'General Medicine', 'Family Doctor', 'james.brown@hospital.com', '+1-555-0106');

-- Insert sample data
INSERT INTO resources (title, description, link) VALUES
('Mental Health Resources', 'Comprehensive guide to mental health support and counseling services', 'https://arxiv.org/pdf/2502.00451'),
('Nutrition Guidelines', 'Evidence-based nutrition recommendations for healthy living', 'https://www.who.int/en/news-room/fact-sheets/detail/healthy-diet?utm_source=chatgpt.com'),
('Exercise Programs', 'Structured fitness programs for different age groups and fitness levels', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11309647/?utm_source=chatgpt.com'),
('Preventive Care', 'Information about regular health screenings and preventive measures', 'https://bmcmedicine.biomedcentral.com/articles/10.1186/s12916-024-03588-5/metrics?utm_source=chatgpt.com');
