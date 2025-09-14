# 🏥 Healthcare Portal - Complete Medical Management System

A modern, comprehensive healthcare management platform built with React and Node.js, featuring role-based authentication, appointment booking, patient management, and administrative tools for healthcare providers.

## 🚀 Tech Stack

### Frontend
- **React 18** - Modern UI library with hooks
- **React Router v6** - Client-side routing
- **Custom CSS** - Modern responsive design
- **Font Awesome** - Icon library
- **Context API** - State management

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web application framework
- **MySQL** - User data and appointments
- **MongoDB** - Activity logging
- **JWT** - JSON Web Tokens for authentication
- **bcryptjs** - Password hashing
- **CORS** - Cross-origin resource sharing

## ✨ Key Features

### 👥 Multi-Role System
- **Patient Portal** - Book appointments, view medical history
- **Doctor Dashboard** - Manage appointments, patient records, prescriptions
- **Admin Panel** - User management, system oversight, analytics

### 🏥 Core Functionality
- 🔐 **Secure Authentication** - JWT-based login with role validation
- 📅 **Appointment Booking** - Interactive time slot selection
- 👨‍⚕️ **Doctor Management** - Availability, patient care, prescriptions
- 📊 **Admin Dashboard** - User management, system analytics
- 📱 **Responsive Design** - Modern UI with smooth animations
- 💬 **Contact System** - 24/7 support with emergency contacts
- 🔒 **Data Security** - Encrypted passwords, protected routes
- 📈 **Activity Logging** - MongoDB-based user activity tracking

## 🚀 Quick Start

### Prerequisites
- **Node.js** (v16 or higher)
- **MySQL** (v8.0 or higher)
- **MongoDB** (v5.0 or higher)
- **npm** or **yarn**

### 📥 Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/healthcare-portal.git
   cd Mitali-HealthProject
   ```

2. **Install Backend Dependencies**
   ```bash
   cd backend
   npm install
   ```

3. **Install Frontend Dependencies**
   ```bash
   cd ../frontend
   npm install
   ```

4. **Database Setup**
   
   **MySQL Setup:**
   ```sql
   CREATE DATABASE healthcare_portal;
   USE healthcare_portal;
   SOURCE backend/database/schema.sql;
   ```
   
   **MongoDB Setup:**
   - Install MongoDB locally or use MongoDB Atlas
   - Create a database named `healthcare_logs`

5. **Environment Configuration**
   
   **Backend (.env):**
   ```bash
   cd backend
   cp .env.example .env
   ```
   
   Update `.env` with your credentials:
   ```env
   # Database
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=your_mysql_password
   DB_NAME=healthcare_portal
   
   # MongoDB
   MONGODB_URI=mongodb://localhost:27017/healthcare_logs
   
   # JWT
   JWT_SECRET=your_super_secret_jwt_key
   
   # Server
   PORT=5000
   FRONTEND_URL=http://localhost:3000
   ```
   
   **Frontend (.env):**
   ```bash
   cd ../frontend
   echo "REACT_APP_API_URL=http://localhost:5000/api" > .env
   ```

6. **Start the Application**
   
   **Option 1: Start both servers simultaneously**
   ```bash
   npm run dev
   ```
   
   **Option 2: Start servers separately**
   ```bash
   # Terminal 1 - Backend
   cd backend && npm run dev
   
   # Terminal 2 - Frontend
   cd frontend && npm start
   ```

### 🌐 Access the Application
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000
- **API Documentation**: http://localhost:5000/api-docs

## 📁 Project Structure

```
📦 Mitali-HealthProject/
├── 🎨 frontend/                    # React Application
│   ├── public/
│   │   ├── index.html
│   │   └── favicon.ico
│   ├── src/
│   │   ├── 🧩 components/          # Reusable UI components
│   │   │   ├── Navbar.js
│   │   │   └── ProtectedRoute.js
│   │   ├── 📄 pages/               # Main page components
│   │   │   ├── Home.js
│   │   │   ├── Login.js
│   │   │   ├── Register.js
│   │   │   ├── Contact.js
│   │   │   ├── Services.js
│   │   │   ├── Appointments.js     # Patient appointment booking
│   │   │   ├── DoctorDashboard.js  # Doctor interface
│   │   │   └── AdminDashboard.js   # Admin panel
│   │   ├── 🔄 context/             # React Context providers
│   │   │   └── AuthContext.js      # Authentication state
│   │   ├── 🌐 services/            # API service functions
│   │   │   └── api.js
│   │   ├── App.js                  # Main app component
│   │   ├── App.css                 # Global styles
│   │   └── index.js               # React entry point
│   ├── package.json
│   └── .env                       # Frontend environment variables
├── ⚙️ backend/                     # Node.js API Server
│   ├── 🔧 config/                  # Configuration files
│   │   ├── database.js            # MySQL connection
│   │   └── mongodb.js             # MongoDB connection
│   ├── 🛣️ routes/                  # API route handlers
│   │   ├── auth.js                # Authentication routes
│   │   ├── appointments.js        # Appointment management
│   │   ├── users.js               # User management
│   │   └── messages.js            # Contact messages
│   ├── 🛡️ middleware/              # Custom middleware
│   │   ├── auth.js                # JWT authentication
│   │   └── activityLogger.js      # Activity logging
│   ├── 📊 models/                  # Data models
│   │   └── ActivityLog.js         # MongoDB activity model
│   ├── 🗄️ database/               # Database schemas
│   │   └── schema.sql             # MySQL table definitions
│   ├── server.js                  # Express server entry point
│   ├── package.json
│   ├── .env                       # Backend environment variables
│   └── .env.example               # Environment template
├── 📋 package.json                 # Root package.json
├── 🚀 vercel.json                  # Deployment configuration
└── 📖 README.md                    # This file
```

## 🔌 API Endpoints

### 🔐 Authentication
- `POST /api/auth/register` - User registration (Patient/Doctor/Admin)
- `POST /api/auth/login` - User login with role validation
- `GET /api/auth/profile` - Get current user profile (protected)
- `PUT /api/auth/profile` - Update user profile (protected)

### 📅 Appointments
- `GET /api/appointments` - Get user appointments (protected)
- `POST /api/appointments` - Book new appointment (protected)
- `PUT /api/appointments/:id` - Update appointment status (protected)
- `DELETE /api/appointments/:id` - Cancel appointment (protected)
- `GET /api/appointments/doctor/:doctorId` - Get doctor's appointments

### 👨‍⚕️ Doctor Management
- `GET /api/doctors` - Get all doctors
- `GET /api/doctors/:id` - Get doctor details
- `GET /api/doctors/:id/availability` - Get doctor availability
- `PUT /api/doctors/:id/availability` - Update availability (doctor only)
- `GET /api/doctors/:id/patients` - Get doctor's patients (doctor only)

### 👥 User Management (Admin)
- `GET /api/users` - Get all users (admin only)
- `POST /api/users` - Create new user (admin only)
- `PUT /api/users/:id` - Update user (admin only)
- `DELETE /api/users/:id` - Delete user (admin only)
- `GET /api/users/stats` - Get user statistics (admin only)

### 💬 Messages & Contact
- `POST /api/messages` - Send contact message
- `GET /api/messages` - Get all messages (admin only)
- `GET /api/messages/my-messages` - Get user's messages (protected)
- `PUT /api/messages/:id/status` - Update message status (admin only)

### 📊 Analytics & Reports (Admin)
- `GET /api/analytics/dashboard` - Get dashboard statistics
- `GET /api/analytics/appointments` - Get appointment analytics
- `GET /api/analytics/users` - Get user analytics
- `GET /api/activity-logs` - Get system activity logs

## 🗄️ Database Schema

### MySQL Tables

#### Users Table
```sql
CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(150) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  role ENUM('patient', 'doctor', 'admin') DEFAULT 'patient',
  phone VARCHAR(20),
  specialization VARCHAR(100), -- For doctors
  department VARCHAR(100),     -- For doctors
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

#### Appointments Table
```sql
CREATE TABLE appointments (
  id INT AUTO_INCREMENT PRIMARY KEY,
  patient_id INT NOT NULL,
  doctor_id INT NOT NULL,
  department VARCHAR(100) NOT NULL,
  appointment_date DATE NOT NULL,
  appointment_time TIME NOT NULL,
  status ENUM('pending_approval', 'scheduled', 'confirmed', 'completed', 'cancelled') DEFAULT 'pending_approval',
  notes TEXT,
  medical_report VARCHAR(255), -- File path for uploaded reports
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (patient_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (doctor_id) REFERENCES users(id) ON DELETE CASCADE
);
```

#### Messages Table
```sql
CREATE TABLE messages (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NULL,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(150) NOT NULL,
  message TEXT NOT NULL,
  status ENUM('unread', 'read', 'replied') DEFAULT 'unread',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
);
```

#### Doctor Availability Table
```sql
CREATE TABLE doctor_availability (
  id INT AUTO_INCREMENT PRIMARY KEY,
  doctor_id INT NOT NULL,
  day_of_week ENUM('monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'),
  start_time TIME,
  end_time TIME,
  break_start TIME,
  break_end TIME,
  is_available BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (doctor_id) REFERENCES users(id) ON DELETE CASCADE
);
```

### MongoDB Collections

#### Activity Logs
```javascript
{
  _id: ObjectId,
  userId: Number,
  userEmail: String,
  userRole: String,
  action: String,
  details: String,
  ipAddress: String,
  userAgent: String,
  timestamp: Date,
  metadata: Object
}
```

## 🛠️ Development Guide

### Default User Accounts

For testing purposes, the system includes default accounts:

```javascript
// Admin Account
Email: admin@healthcare.com
Password: admin123
Role: Admin

// Doctor Account
Email: doctor@healthcare.com
Password: doctor123
Role: Doctor
Specialization: Cardiology

// Patient Account
Email: patient@healthcare.com
Password: patient123
Role: Patient
```

### 🔧 Development Commands

```bash
# Install all dependencies
npm run install-all

# Start both frontend and backend
npm run dev

# Start frontend only
npm run start:frontend

# Start backend only
npm run start:backend

# Build frontend for production
npm run build:frontend

# Run tests
npm run test

# Lint code
npm run lint
```

### 🌍 Environment Variables

**Backend (.env):**
```env
# Database Configuration
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=healthcare_portal
DB_PORT=3306

# MongoDB Configuration
MONGODB_URI=mongodb://localhost:27017/healthcare_logs

# JWT Configuration
JWT_SECRET=your_super_secret_jwt_key_here
JWT_EXPIRES_IN=24h

# Server Configuration
PORT=5000
NODE_ENV=development
FRONTEND_URL=http://localhost:3000

# File Upload Configuration
UPLOAD_DIR=uploads
MAX_FILE_SIZE=10485760  # 10MB

# Email Configuration (Optional)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your_email@gmail.com
SMTP_PASS=your_app_password
```

**Frontend (.env):**
```env
# API Configuration
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_UPLOAD_URL=http://localhost:5000/uploads

# App Configuration
REACT_APP_NAME=Healthcare Portal
REACT_APP_VERSION=1.0.0

# Feature Flags
REACT_APP_ENABLE_NOTIFICATIONS=true
REACT_APP_ENABLE_FILE_UPLOAD=true
```

## 🚀 Deployment

### 🌐 Frontend Deployment (Vercel/Netlify)

**Vercel (Recommended):**
1. Push code to GitHub
2. Connect repository to Vercel
3. Set build settings:
   ```
   Build Command: cd frontend && npm run build
   Output Directory: frontend/build
   Install Command: cd frontend && npm install
   ```
4. Add environment variables in Vercel dashboard

**Netlify:**
1. Build the app: `cd frontend && npm run build`
2. Deploy `frontend/build` folder to Netlify
3. Set environment variables in Netlify dashboard

### ⚙️ Backend Deployment (Railway/Render)

**Railway (Recommended):**
1. Connect GitHub repository
2. Set root directory to `backend`
3. Add environment variables
4. Deploy automatically

**Render:**
1. Create new Web Service
2. Connect GitHub repository
3. Set build and start commands:
   ```
   Build Command: cd backend && npm install
   Start Command: cd backend && npm start
   ```
4. Add environment variables

### 🗄️ Database Deployment

**MySQL (PlanetScale/Railway):**
- Create database instance
- Import schema from `backend/database/schema.sql`
- Update connection string in environment variables

**MongoDB (MongoDB Atlas):**
- Create cluster
- Update `MONGODB_URI` in environment variables

### 📋 Deployment Checklist

- [ ] Update API URLs in frontend environment
- [ ] Set production database credentials
- [ ] Configure CORS for production domains
- [ ] Set secure JWT secret
- [ ] Enable HTTPS
- [ ] Configure file upload storage
- [ ] Set up monitoring and logging
- [ ] Test all functionality in production

## 🔒 Security Features

- 🔐 **Password Security**: bcryptjs hashing with salt rounds
- 🎫 **JWT Authentication**: Secure token-based authentication
- 🛡️ **Role-Based Access**: Patient, Doctor, Admin role validation
- 🚫 **CORS Protection**: Configured for specific origins
- 💉 **SQL Injection Prevention**: Parameterized queries
- 🧹 **Input Sanitization**: Data validation and cleaning
- 📝 **Activity Logging**: MongoDB-based user action tracking
- 🔒 **Protected Routes**: Middleware-based route protection
- 📁 **File Upload Security**: Type and size validation
- 🌐 **HTTPS Ready**: SSL/TLS configuration support

## 🎯 User Roles & Permissions

### 👤 Patient
- ✅ Register/Login
- ✅ Book appointments with doctors
- ✅ View appointment history
- ✅ Upload medical reports
- ✅ Send contact messages
- ✅ View healthcare services

### 👨‍⚕️ Doctor
- ✅ Login to doctor dashboard
- ✅ View and manage appointments
- ✅ Update appointment status
- ✅ View patient medical history
- ✅ Create and manage prescriptions
- ✅ Set availability schedule
- ✅ Add appointment notes

### 👨‍💼 Admin
- ✅ Full system access
- ✅ User management (CRUD operations)
- ✅ Appointment oversight
- ✅ System analytics and reports
- ✅ Message management
- ✅ Activity log monitoring
- ✅ Doctor approval workflow

## 🤝 Contributing

1. **Fork** the repository
2. **Create** a feature branch (`git checkout -b feature/amazing-feature`)
3. **Commit** your changes (`git commit -m 'Add amazing feature'`)
4. **Push** to the branch (`git push origin feature/amazing-feature`)
5. **Open** a Pull Request

### 📋 Development Guidelines
- Follow existing code style
- Add comments for complex logic
- Update README if needed
- Test your changes thoroughly
- Ensure responsive design

## 📞 Support

- 📧 **Email**: support@healthcareportal.com
- 📱 **Phone**: +1 (555) 123-4567
- 🚨 **Emergency**: 911 or +1 (555) 911-HELP
- 💬 **Issues**: [GitHub Issues](https://github.com/yourusername/healthcare-portal/issues)

## 📄 License

This project is licensed under the **MIT License** - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Built with ❤️ for healthcare providers
- Icons by [Font Awesome](https://fontawesome.com/)
- UI inspiration from modern healthcare platforms
- Special thanks to the open-source community

---

**⭐ If you find this project helpful, please give it a star on GitHub!**
