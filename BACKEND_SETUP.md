# CampusNest Backend Setup Guide

## 📁 PHASE 1: BACKEND FOLDER STRUCTURE

Create this folder structure in a separate backend directory (outside of this Vite project):

```
campusnest-backend/
│
├── server.js                 # Main entry point for the Express server
├── .env                      # Environment variables (MongoDB URI, JWT Secret)
├── package.json              # Node.js dependencies
│
├── config/
│   └── database.js          # MongoDB connection configuration
│
├── models/
│   ├── User.js              # User schema with roles (Student, Owner, Admin)
│   └── Property.js          # Property schema for PG/Hostel listings
│
├── routes/
│   ├── authRoutes.js        # Authentication endpoints (Register/Login)
│   └── propertyRoutes.js    # Property CRUD endpoints
│
├── middleware/
│   ├── authMiddleware.js    # JWT token verification middleware
│   └── roleMiddleware.js    # Role-based access control
│
└── controllers/
    ├── authController.js    # Authentication logic
    └── propertyController.js # Property CRUD logic
```

## 🔧 Step 1: Initialize Backend Project

Open a new terminal and run these commands:

```bash
# Create backend directory
mkdir campusnest-backend
cd campusnest-backend

# Initialize Node.js project
npm init -y

# Install required dependencies
npm install express mongoose dotenv bcryptjs jsonwebtoken cors

# Install development dependencies
npm install --save-dev nodemon
```

## 📦 Dependencies Explanation:
- **express**: Web framework for building REST APIs
- **mongoose**: MongoDB object modeling tool
- **dotenv**: Loads environment variables from .env file
- **bcryptjs**: Password hashing library for security
- **jsonwebtoken**: Creates and verifies JWT tokens for authentication
- **cors**: Enables Cross-Origin Resource Sharing for frontend-backend communication
- **nodemon**: Auto-restarts server on code changes (development only)

## 🔐 Step 2: Create .env File

Create `.env` in the root of campusnest-backend:

```env
# MongoDB Atlas Connection String
# Replace <username>, <password>, and <cluster-url> with your MongoDB Atlas credentials
MONGODB_URI=mongodb+srv://<username>:[REDACTED: database password]@<cluster-url>/campusnest?retryWrites=true&w=majority

# JWT Secret Key for token generation
# This should be a long random string - NEVER share this publicly
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production

# Server Port
PORT=5000

# Node Environment
NODE_ENV=development
```

**How to get MongoDB Atlas URI:**
1. Go to https://www.mongodb.com/cloud/atlas
2. Create a free account and cluster
3. Click "Connect" → "Connect your application"
4. Copy the connection string and replace <username> and <password>

## 📝 Step 3: Update package.json Scripts

Add these scripts to your `package.json`:

```json
"scripts": {
  "start": "node server.js",
  "dev": "nodemon server.js",
  "test": "echo \"Error: no test specified\" && exit 1"
}
```

---

# Next Steps

Continue reading the following files for complete code implementation:
- `BACKEND_SERVER.md` - server.js and database connection
- `BACKEND_MODELS.md` - User and Property schemas
- `BACKEND_ROUTES.md` - API endpoints
- `BACKEND_TESTING.md` - Postman testing guide
