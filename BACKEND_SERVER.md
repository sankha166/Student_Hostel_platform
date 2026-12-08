# CampusNest Backend - Server Setup

## 📄 server.js - Main Entry Point

Create `server.js` in the root of campusnest-backend:

```javascript
// ============================================
// CAMPUSNEST - MAIN SERVER FILE
// Purpose: Initialize Express server and connect to MongoDB
// ============================================

// Import required packages
const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const cors = require('cors');

// Load environment variables from .env file
// This must be called before accessing process.env variables
dotenv.config();

// Import route files (we'll create these later)
const authRoutes = require('./routes/authRoutes');
const propertyRoutes = require('./routes/propertyRoutes');

// ============================================
// EXPRESS APP INITIALIZATION
// ============================================

// Create Express application instance
// Using descriptive variable name as per your requirement
const campusNestApp = express();

// Define server port (defaults to 5000 if not in .env)
const SERVER_PORT = process.env.PORT || 5000;

// ============================================
// MIDDLEWARE CONFIGURATION
// ============================================

// CORS Middleware: Allows frontend (React) to communicate with backend
// Without this, browser will block requests due to Same-Origin Policy
campusNestApp.use(cors({
  origin: 'http://localhost:5173', // Vite's default port
  credentials: true // Allow cookies to be sent
}));

// Body Parser Middleware: Parses incoming JSON requests
// This allows us to access req.body in our route handlers
campusNestApp.use(express.json());

// URL-encoded Middleware: Parses URL-encoded data (form submissions)
campusNestApp.use(express.urlencoded({ extended: true }));

// ============================================
// MONGODB CONNECTION
// ============================================

/**
 * Connect to MongoDB Atlas database
 * Using async/await for better error handling
 */
const connectToMongoDB = async () => {
  try {
    // Attempt to connect to MongoDB using connection string from .env
    await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true, // Use new URL parser
      useUnifiedTopology: true, // Use new connection management engine
    });
    
    console.log('✅ MongoDB Atlas Connected Successfully!');
    console.log(`📊 Database: ${mongoose.connection.name}`);
    
  } catch (connectionError) {
    // If connection fails, log error and exit process
    console.error('❌ MongoDB Connection Error:', connectionError.message);
    console.error('💡 Check your MONGODB_URI in .env file');
    // Exit with failure code
    process.exit(1);
  }
};

// Execute the database connection
connectToMongoDB();

// ============================================
// DATABASE CONNECTION EVENT LISTENERS
// ============================================

// Listen for successful connection
mongoose.connection.on('connected', () => {
  console.log('🔗 Mongoose connected to MongoDB Atlas');
});

// Listen for connection errors after initial connection
mongoose.connection.on('error', (err) => {
  console.error('⚠️  Mongoose connection error:', err);
});

// Listen for disconnection events
mongoose.connection.on('disconnected', () => {
  console.log('🔌 Mongoose disconnected from MongoDB');
});

// ============================================
// API ROUTES REGISTRATION
// ============================================

// Test route to verify server is running
campusNestApp.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'CampusNest API is running successfully! 🚀',
    version: '1.0.0',
    endpoints: {
      auth: '/api/auth',
      properties: '/api/properties'
    }
  });
});

// Authentication Routes: /api/auth/register, /api/auth/login
campusNestApp.use('/api/auth', authRoutes);

// Property Routes: /api/properties (CRUD operations)
campusNestApp.use('/api/properties', propertyRoutes);

// ============================================
// ERROR HANDLING MIDDLEWARE
// ============================================

// 404 Handler: Catches all undefined routes
campusNestApp.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'API endpoint not found',
    requestedUrl: req.originalUrl
  });
});

// Global Error Handler: Catches all errors in the application
campusNestApp.use((err, req, res, next) => {
  console.error('❌ Server Error:', err.stack);
  
  res.status(err.status || 500).json({
    success: false,
    message: err.message || 'Internal Server Error',
    error: process.env.NODE_ENV === 'development' ? err.stack : undefined
  });
});

// ============================================
// START SERVER
// ============================================

/**
 * Start the Express server on specified port
 * Only start after MongoDB connection is successful
 */
campusNestApp.listen(SERVER_PORT, () => {
  console.log(`\n🌐 CampusNest Server is running!`);
  console.log(`📍 URL: http://localhost:${SERVER_PORT}`);
  console.log(`🔧 Environment: ${process.env.NODE_ENV}`);
  console.log(`\n📚 Available endpoints:`);
  console.log(`   GET  /                      - Server status`);
  console.log(`   POST /api/auth/register     - User registration`);
  console.log(`   POST /api/auth/login        - User login`);
  console.log(`   GET  /api/properties        - Get all properties`);
  console.log(`   POST /api/properties        - Add new property`);
  console.log(`\n⏰ Server started at: ${new Date().toLocaleString()}\n`);
});

// ============================================
// GRACEFUL SHUTDOWN
// ============================================

/**
 * Handle process termination gracefully
 * Close database connection before exiting
 */
process.on('SIGINT', async () => {
  console.log('\n🛑 Shutting down server gracefully...');
  
  try {
    await mongoose.connection.close();
    console.log('✅ MongoDB connection closed');
    process.exit(0);
  } catch (err) {
    console.error('❌ Error during shutdown:', err);
    process.exit(1);
  }
});

// Export the app for testing purposes
module.exports = campusNestApp;
```

## 🧪 Testing the Server

1. **Start the server:**
   ```bash
   npm run dev
   ```

2. **Expected Output:**
   ```
   ✅ MongoDB Atlas Connected Successfully!
   📊 Database: campusnest
   🔗 Mongoose connected to MongoDB Atlas
   
   🌐 CampusNest Server is running!
   📍 URL: http://localhost:5000
   🔧 Environment: development
   ```

3. **Test in browser:**
   - Open http://localhost:5000
   - You should see a JSON response with API information

## 📝 Key Concepts for Viva:

**Q: Why do we use express.json() middleware?**
A: It parses incoming JSON payloads and makes the data available in `req.body`. Without it, we cannot read JSON data sent from the frontend.

**Q: What is CORS and why do we need it?**
A: CORS (Cross-Origin Resource Sharing) allows our React frontend (localhost:5173) to make requests to our backend (localhost:5000). Browsers block cross-origin requests by default for security.

**Q: Why use async/await for MongoDB connection?**
A: Database operations are asynchronous. Using async/await makes the code cleaner and allows us to handle errors properly with try-catch blocks.

**Q: What is the purpose of process.exit(1)?**
A: It terminates the Node.js process with a failure code. If MongoDB connection fails, there's no point in running the server.

**Q: Why separate routes into different files?**
A: Following the MVC pattern and separation of concerns makes code maintainable, testable, and easier to understand.
