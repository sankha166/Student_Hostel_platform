# CampusNest Backend - API Routes (PHASE 2)

## 🔐 Authentication Routes

### Setup Middleware First

Create `middleware/authMiddleware.js`:

```javascript
// ============================================
// JWT AUTHENTICATION MIDDLEWARE
// Purpose: Verify JWT tokens and protect routes
// ============================================

const jwt = require('jsonwebtoken');
const User = require('../models/User');

/**
 * Middleware to verify JWT token and authenticate user
 * This runs before protected route handlers
 * 
 * How it works:
 * 1. Extract token from Authorization header
 * 2. Verify token using JWT secret
 * 3. Decode token to get user ID
 * 4. Fetch user from database
 * 5. Attach user to request object
 * 
 * For Viva: Explain the authentication flow
 */
const authenticateUserToken = async (req, res, next) => {
  try {
    // Get token from Authorization header
    // Format: "Bearer <token>"
    const authorizationHeader = req.header('Authorization');

    // Check if Authorization header exists
    if (!authorizationHeader) {
      return res.status(401).json({
        success: false,
        message: 'Access denied. No token provided.'
      });
    }

    // Extract token (remove "Bearer " prefix)
    const tokenFromHeader = authorizationHeader.replace('Bearer ', '');

    // Verify token is present
    if (!tokenFromHeader) {
      return res.status(401).json({
        success: false,
        message: 'Access denied. Invalid token format.'
      });
    }

    // Verify and decode the JWT token
    // This will throw an error if token is invalid or expired
    const decodedTokenData = jwt.verify(
      tokenFromHeader,
      process.env.JWT_SECRET
    );

    // Find user by ID from token payload
    // Exclude password from result
    const authenticatedUser = await User.findById(decodedTokenData.userId);

    // Check if user still exists
    if (!authenticatedUser) {
      return res.status(401).json({
        success: false,
        message: 'User no longer exists'
      });
    }

    // Check if user account is active
    if (!authenticatedUser.isActive) {
      return res.status(403).json({
        success: false,
        message: 'Account has been deactivated'
      });
    }

    // Attach user to request object for use in route handlers
    req.user = authenticatedUser;
    req.userId = authenticatedUser._id;

    // Continue to next middleware/route handler
    next();

  } catch (authenticationError) {
    console.error('🔒 Authentication error:', authenticationError.message);

    // Handle specific JWT errors
    if (authenticationError.name === 'JsonWebTokenError') {
      return res.status(401).json({
        success: false,
        message: 'Invalid token'
      });
    }

    if (authenticationError.name === 'TokenExpiredError') {
      return res.status(401).json({
        success: false,
        message: 'Token expired. Please login again'
      });
    }

    // Generic error response
    res.status(500).json({
      success: false,
      message: 'Authentication failed'
    });
  }
};

module.exports = { authenticateUserToken };
```

Create `middleware/roleMiddleware.js`:

```javascript
// ============================================
// ROLE-BASED ACCESS CONTROL MIDDLEWARE
// Purpose: Restrict routes based on user roles
// ============================================

/**
 * Middleware to check if user has required role
 * Must be used AFTER authenticateUserToken middleware
 * 
 * Usage: authorizeUserRole('Owner', 'Admin')
 */
const authorizeUserRole = (...allowedRoles) => {
  return (req, res, next) => {
    try {
      // Check if user exists (set by authenticateUserToken)
      if (!req.user) {
        return res.status(401).json({
          success: false,
          message: 'Authentication required'
        });
      }

      // Check if user's role is in allowed roles
      const userHasPermission = allowedRoles.includes(req.user.role);

      if (!userHasPermission) {
        return res.status(403).json({
          success: false,
          message: `Access denied. ${allowedRoles.join(' or ')} role required.`,
          userRole: req.user.role
        });
      }

      // User has required role, proceed
      next();

    } catch (authorizationError) {
      console.error('🚫 Authorization error:', authorizationError.message);
      res.status(500).json({
        success: false,
        message: 'Authorization failed'
      });
    }
  };
};

module.exports = { authorizeUserRole };
```

---

## 🔑 authRoutes.js - Authentication Endpoints

Create `routes/authRoutes.js`:

```javascript
// ============================================
// AUTHENTICATION ROUTES
// Purpose: Handle user registration and login
// ============================================

const express = require('express');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

// Create router instance
const authRouter = express.Router();

// ============================================
// HELPER FUNCTION: GENERATE JWT TOKEN
// ============================================

/**
 * Generate JWT token for authenticated user
 * Token contains user ID and is valid for 7 days
 * 
 * For Viva: What is JWT?
 * Answer: JSON Web Token - a secure way to transmit information
 * between parties as a JSON object. It's digitally signed so it
 * can be verified and trusted.
 */
const generateAuthToken = (userId) => {
  const tokenPayload = {
    userId: userId
  };

  const jwtToken = jwt.sign(
    tokenPayload,
    process.env.JWT_SECRET,
    {
      expiresIn: '7d' // Token expires in 7 days
    }
  );

  return jwtToken;
};

// ============================================
// POST /api/auth/register - USER REGISTRATION
// ============================================

/**
 * Register a new user (Student/Owner/Admin)
 * Public route - no authentication required
 * 
 * Request Body:
 * {
 *   "fullName": "John Doe",
 *   "email": "john@example.com",
 *   "password": "password123",
 *   "phoneNumber": "9876543210",
 *   "role": "Student"
 * }
 */
authRouter.post('/register', async (req, res) => {
  try {
    // Extract user data from request body
    const {
      fullName,
      email,
      password,
      phoneNumber,
      role
    } = req.body;

    // Validation: Check if all required fields are provided
    if (!fullName || !email || !password || !phoneNumber) {
      return res.status(400).json({
        success: false,
        message: 'Please provide all required fields',
        requiredFields: ['fullName', 'email', 'password', 'phoneNumber']
      });
    }

    // Check if user with this email already exists
    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: 'User with this email already exists',
        suggestion: 'Try logging in instead'
      });
    }

    // Create new user object
    const newUserData = new User({
      fullName,
      email,
      password, // Will be hashed automatically by pre-save middleware
      phoneNumber,
      role: role || 'Student' // Default to Student if not provided
    });

    // Save user to database
    // This triggers the pre-save middleware that hashes the password
    await newUserData.save();

    // Generate JWT token for automatic login after registration
    const authToken = generateAuthToken(newUserData._id);

    // Get user public profile (without password)
    const userPublicProfile = newUserData.getPublicProfile();

    // Send success response
    res.status(201).json({
      success: true,
      message: 'Registration successful! Welcome to CampusNest',
      data: {
        user: userPublicProfile,
        token: authToken,
        tokenType: 'Bearer'
      }
    });

    console.log(`✅ New user registered: ${email} (${role})`);

  } catch (registrationError) {
    console.error('❌ Registration error:', registrationError);

    // Handle validation errors from Mongoose
    if (registrationError.name === 'ValidationError') {
      const validationErrors = Object.values(registrationError.errors).map(
        err => err.message
      );

      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: validationErrors
      });
    }

    // Handle duplicate key error (email already exists)
    if (registrationError.code === 11000) {
      return res.status(409).json({
        success: false,
        message: 'Email already registered'
      });
    }

    // Generic error response
    res.status(500).json({
      success: false,
      message: 'Registration failed. Please try again later'
    });
  }
});

// ============================================
// POST /api/auth/login - USER LOGIN
// ============================================

/**
 * Authenticate user and return JWT token
 * Public route - no authentication required
 * 
 * Request Body:
 * {
 *   "email": "john@example.com",
 *   "password": "password123"
 * }
 */
authRouter.post('/login', async (req, res) => {
  try {
    // Extract credentials from request body
    const { email, password } = req.body;

    // Validation: Check if email and password are provided
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Please provide email and password'
      });
    }

    // Find user by email and include password field
    // We use .select('+password') because password field has select: false
    const userRecord = await User.findOne({ email }).select('+password');

    // Check if user exists
    if (!userRecord) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password'
      });
    }

    // Check if account is active
    if (!userRecord.isActive) {
      return res.status(403).json({
        success: false,
        message: 'Your account has been deactivated. Contact admin.'
      });
    }

    // Verify password using comparePassword method
    const isPasswordCorrect = await userRecord.comparePassword(password);

    if (!isPasswordCorrect) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password'
      });
    }

    // Password is correct - generate JWT token
    const authToken = generateAuthToken(userRecord._id);

    // Get user public profile
    const userPublicProfile = userRecord.getPublicProfile();

    // Send success response
    res.status(200).json({
      success: true,
      message: 'Login successful!',
      data: {
        user: userPublicProfile,
        token: authToken,
        tokenType: 'Bearer'
      }
    });

    console.log(`✅ User logged in: ${email} (${userRecord.role})`);

  } catch (loginError) {
    console.error('❌ Login error:', loginError);

    res.status(500).json({
      success: false,
      message: 'Login failed. Please try again later'
    });
  }
});

// ============================================
// GET /api/auth/me - GET CURRENT USER
// ============================================

/**
 * Get currently authenticated user's profile
 * Protected route - requires authentication
 * 
 * Headers:
 * Authorization: Bearer <token>
 */
const { authenticateUserToken } = require('../middleware/authMiddleware');

authRouter.get('/me', authenticateUserToken, async (req, res) => {
  try {
    // User is already attached to req by authenticateUserToken middleware
    const currentUserProfile = req.user.getPublicProfile();

    res.status(200).json({
      success: true,
      data: {
        user: currentUserProfile
      }
    });

  } catch (error) {
    console.error('❌ Get user error:', error);

    res.status(500).json({
      success: false,
      message: 'Failed to get user data'
    });
  }
});

// ============================================
// POST /api/auth/logout - USER LOGOUT
// ============================================

/**
 * Logout user
 * Note: With JWT, logout is handled on client side by deleting token
 * This endpoint is optional and can be used for logging/analytics
 */
authRouter.post('/logout', authenticateUserToken, (req, res) => {
  // In a real application, you might want to:
  // 1. Add token to blacklist
  // 2. Log logout event
  // 3. Clear any server-side sessions

  res.status(200).json({
    success: true,
    message: 'Logged out successfully',
    instruction: 'Please remove token from client storage'
  });

  console.log(`👋 User logged out: ${req.user.email}`);
});

// Export router
module.exports = authRouter;

// ============================================
// VIVA QUESTIONS & ANSWERS
// ============================================

/*
Q1: Why don't we send specific error messages like "Email doesn't exist" vs "Wrong password"?
A: Security. We use generic "Invalid email or password" to prevent
   account enumeration attacks where hackers test if emails exist.

Q2: What is the difference between 401 and 403 status codes?
A: 401 = Unauthenticated (not logged in)
   403 = Unauthorized (logged in but don't have permission)

Q3: Why hash passwords? Why not encrypt?
A: Hashing is one-way - can't be reversed. Encryption is two-way.
   We don't need to know the original password, just verify it matches.

Q4: How does JWT work?
A: Server creates a token containing user ID, signs it with secret.
   Client stores token and sends it with each request.
   Server verifies signature to confirm token hasn't been tampered with.

Q5: Where should client store JWT token?
A: localStorage or sessionStorage. NOT in cookies without httpOnly flag
   (vulnerable to XSS attacks).

Q6: What happens if JWT_SECRET is compromised?
A: Attacker can create fake tokens. Must change secret and invalidate all tokens.

Q7: Why use status code 409 for duplicate email?
A: 409 Conflict indicates request conflicts with current state (email already exists).
*/
```

---

## 🏠 propertyRoutes.js - Property CRUD Operations

Create `routes/propertyRoutes.js`:

```javascript
// ============================================
// PROPERTY ROUTES
// Purpose: Handle property CRUD operations
// ============================================

const express = require('express');
const Property = require('../models/Property');
const { authenticateUserToken } = require('../middleware/authMiddleware');
const { authorizeUserRole } = require('../middleware/roleMiddleware');

// Create router instance
const propertyRouter = express.Router();

// ============================================
// GET /api/properties - GET ALL PROPERTIES
// ============================================

/**
 * Get all approved and available properties
 * Public route - no authentication required
 * Supports search by city
 * 
 * Query Parameters:
 * - city: Filter by city name
 * - type: Filter by property type
 * - minRent: Minimum rent
 * - maxRent: Maximum rent
 */
propertyRouter.get('/', async (req, res) => {
  try {
    // Extract query parameters
    const { city, type, minRent, maxRent, accommodationType } = req.query;

    // Build filter object
    const filterCriteria = {
      verificationStatus: 'Approved',
      isAvailable: true
    };

    // Add city filter if provided
    if (city) {
      filterCriteria['address.city'] = new RegExp(city, 'i'); // Case-insensitive
    }

    // Add property type filter
    if (type) {
      filterCriteria.propertyType = type;
    }

    // Add rent range filter
    if (minRent || maxRent) {
      filterCriteria.rentAmount = {};
      if (minRent) filterCriteria.rentAmount.$gte = Number(minRent);
      if (maxRent) filterCriteria.rentAmount.$lte = Number(maxRent);
    }

    // Add accommodation type filter
    if (accommodationType) {
      filterCriteria.accommodationType = accommodationType;
    }

    // Find properties with filters
    const allApprovedProperties = await Property.find(filterCriteria)
      .populate('ownerId', 'fullName email phoneNumber') // Include owner details
      .sort({ createdAt: -1 }); // Newest first

    res.status(200).json({
      success: true,
      count: allApprovedProperties.length,
      data: {
        properties: allApprovedProperties
      }
    });

  } catch (fetchError) {
    console.error('❌ Error fetching properties:', fetchError);

    res.status(500).json({
      success: false,
      message: 'Failed to fetch properties'
    });
  }
});

// ============================================
// GET /api/properties/:id - GET SINGLE PROPERTY
// ============================================

/**
 * Get detailed information about a specific property
 * Public route - no authentication required
 * Increments view count
 */
propertyRouter.get('/:id', async (req, res) => {
  try {
    const propertyId = req.params.id;

    // Find property by ID and populate owner details
    const propertyDetails = await Property.findById(propertyId)
      .populate('ownerId', 'fullName email phoneNumber profilePicture');

    // Check if property exists
    if (!propertyDetails) {
      return res.status(404).json({
        success: false,
        message: 'Property not found'
      });
    }

    // Increment view count (for analytics)
    await propertyDetails.incrementViewCount();

    res.status(200).json({
      success: true,
      data: {
        property: propertyDetails
      }
    });

  } catch (fetchError) {
    console.error('❌ Error fetching property:', fetchError);

    // Handle invalid ObjectId
    if (fetchError.kind === 'ObjectId') {
      return res.status(400).json({
        success: false,
        message: 'Invalid property ID'
      });
    }

    res.status(500).json({
      success: false,
      message: 'Failed to fetch property details'
    });
  }
});

// ============================================
// POST /api/properties - CREATE PROPERTY
// ============================================

/**
 * Add a new property listing
 * Protected route - Only Owners can add properties
 * 
 * Headers:
 * Authorization: Bearer <token>
 * 
 * Request Body: See Property model schema
 */
propertyRouter.post(
  '/',
  authenticateUserToken,
  authorizeUserRole('Owner'),
  async (req, res) => {
    try {
      // Extract property data from request body
      const propertyData = req.body;

      // Add owner ID from authenticated user
      propertyData.ownerId = req.userId;

      // Create new property
      const newPropertyListing = new Property(propertyData);

      // Save to database
      await newPropertyListing.save();

      // Populate owner details for response
      await newPropertyListing.populate('ownerId', 'fullName email phoneNumber');

      res.status(201).json({
        success: true,
        message: 'Property added successfully! Pending admin approval.',
        data: {
          property: newPropertyListing
        }
      });

      console.log(`✅ New property added by: ${req.user.email}`);

    } catch (creationError) {
      console.error('❌ Error creating property:', creationError);

      // Handle validation errors
      if (creationError.name === 'ValidationError') {
        const validationErrors = Object.values(creationError.errors).map(
          err => err.message
        );

        return res.status(400).json({
          success: false,
          message: 'Validation failed',
          errors: validationErrors
        });
      }

      res.status(500).json({
        success: false,
        message: 'Failed to add property'
      });
    }
  }
);

// ============================================
// GET /api/properties/owner/my-properties
// ============================================

/**
 * Get all properties of logged-in owner
 * Protected route - Only Owners can access
 */
propertyRouter.get(
  '/owner/my-properties',
  authenticateUserToken,
  authorizeUserRole('Owner'),
  async (req, res) => {
    try {
      // Find all properties of this owner
      const ownerProperties = await Property.find({ ownerId: req.userId })
        .sort({ createdAt: -1 });

      res.status(200).json({
        success: true,
        count: ownerProperties.length,
        data: {
          properties: ownerProperties
        }
      });

    } catch (fetchError) {
      console.error('❌ Error fetching owner properties:', fetchError);

      res.status(500).json({
        success: false,
        message: 'Failed to fetch your properties'
      });
    }
  }
);

// ============================================
// PUT /api/properties/:id - UPDATE PROPERTY
// ============================================

/**
 * Update property details
 * Protected route - Only property owner can update
 */
propertyRouter.put(
  '/:id',
  authenticateUserToken,
  authorizeUserRole('Owner'),
  async (req, res) => {
    try {
      const propertyId = req.params.id;
      const updateData = req.body;

      // Find property
      const propertyToUpdate = await Property.findById(propertyId);

      if (!propertyToUpdate) {
        return res.status(404).json({
          success: false,
          message: 'Property not found'
        });
      }

      // Check if user owns this property
      if (propertyToUpdate.ownerId.toString() !== req.userId.toString()) {
        return res.status(403).json({
          success: false,
          message: 'You can only update your own properties'
        });
      }

      // Update property
      const updatedProperty = await Property.findByIdAndUpdate(
        propertyId,
        updateData,
        {
          new: true, // Return updated document
          runValidators: true // Run model validations
        }
      ).populate('ownerId', 'fullName email phoneNumber');

      res.status(200).json({
        success: true,
        message: 'Property updated successfully',
        data: {
          property: updatedProperty
        }
      });

      console.log(`✅ Property updated: ${propertyId}`);

    } catch (updateError) {
      console.error('❌ Error updating property:', updateError);

      if (updateError.name === 'ValidationError') {
        const validationErrors = Object.values(updateError.errors).map(
          err => err.message
        );

        return res.status(400).json({
          success: false,
          message: 'Validation failed',
          errors: validationErrors
        });
      }

      res.status(500).json({
        success: false,
        message: 'Failed to update property'
      });
    }
  }
);

// ============================================
// DELETE /api/properties/:id - DELETE PROPERTY
// ============================================

/**
 * Delete a property
 * Protected route - Only property owner can delete
 */
propertyRouter.delete(
  '/:id',
  authenticateUserToken,
  authorizeUserRole('Owner'),
  async (req, res) => {
    try {
      const propertyId = req.params.id;

      // Find property
      const propertyToDelete = await Property.findById(propertyId);

      if (!propertyToDelete) {
        return res.status(404).json({
          success: false,
          message: 'Property not found'
        });
      }

      // Check ownership
      if (propertyToDelete.ownerId.toString() !== req.userId.toString()) {
        return res.status(403).json({
          success: false,
          message: 'You can only delete your own properties'
        });
      }

      // Delete property
      await Property.findByIdAndDelete(propertyId);

      res.status(200).json({
        success: true,
        message: 'Property deleted successfully'
      });

      console.log(`🗑️  Property deleted: ${propertyId}`);

    } catch (deleteError) {
      console.error('❌ Error deleting property:', deleteError);

      res.status(500).json({
        success: false,
        message: 'Failed to delete property'
      });
    }
  }
);

// ============================================
// ADMIN ROUTES
// ============================================

/**
 * Get pending properties for approval
 * Protected route - Only Admin can access
 */
propertyRouter.get(
  '/admin/pending',
  authenticateUserToken,
  authorizeUserRole('Admin'),
  async (req, res) => {
    try {
      const pendingProperties = await Property.findPendingProperties();

      res.status(200).json({
        success: true,
        count: pendingProperties.length,
        data: {
          properties: pendingProperties
        }
      });

    } catch (fetchError) {
      console.error('❌ Error fetching pending properties:', fetchError);

      res.status(500).json({
        success: false,
        message: 'Failed to fetch pending properties'
      });
    }
  }
);

/**
 * Approve or reject property
 * Protected route - Only Admin can access
 */
propertyRouter.patch(
  '/admin/:id/verify',
  authenticateUserToken,
  authorizeUserRole('Admin'),
  async (req, res) => {
    try {
      const propertyId = req.params.id;
      const { verificationStatus, rejectionReason } = req.body;

      // Validate status
      if (!['Approved', 'Rejected'].includes(verificationStatus)) {
        return res.status(400).json({
          success: false,
          message: 'Status must be either Approved or Rejected'
        });
      }

      // If rejecting, reason is required
      if (verificationStatus === 'Rejected' && !rejectionReason) {
        return res.status(400).json({
          success: false,
          message: 'Rejection reason is required'
        });
      }

      // Update property
      const updateData = {
        verificationStatus,
        rejectionReason: verificationStatus === 'Rejected' ? rejectionReason : null
      };

      const verifiedProperty = await Property.findByIdAndUpdate(
        propertyId,
        updateData,
        { new: true }
      ).populate('ownerId', 'fullName email phoneNumber');

      if (!verifiedProperty) {
        return res.status(404).json({
          success: false,
          message: 'Property not found'
        });
      }

      res.status(200).json({
        success: true,
        message: `Property ${verificationStatus.toLowerCase()} successfully`,
        data: {
          property: verifiedProperty
        }
      });

      console.log(`✅ Property ${verificationStatus}: ${propertyId}`);

    } catch (verifyError) {
      console.error('❌ Error verifying property:', verifyError);

      res.status(500).json({
        success: false,
        message: 'Failed to verify property'
      });
    }
  }
);

// Export router
module.exports = propertyRouter;

// ============================================
// VIVA QUESTIONS & ANSWERS
// ============================================

/*
Q1: Why do we check ownership before allowing update/delete?
A: Security. Prevents one owner from modifying another owner's properties.

Q2: What is the purpose of populate()?
A: It replaces the ownerId (ObjectId) with the actual owner document,
   so we can show owner name and contact in the response.

Q3: Why use different HTTP methods (GET, POST, PUT, DELETE)?
A: RESTful API convention:
   GET = Read, POST = Create, PUT/PATCH = Update, DELETE = Delete

Q4: What's the difference between findByIdAndUpdate and save()?
A: findByIdAndUpdate is atomic (single database operation).
   save() requires loading document first, then saving (two operations).

Q5: Why return 403 instead of 404 for unauthorized access?
A: 404 = Resource doesn't exist
   403 = Resource exists but you don't have permission
   This distinction helps with debugging and security.

Q6: What is the purpose of verificationStatus?
A: Admin approval system. Ensures quality control before properties
   are visible to students.

Q7: Why increment view count?
A: Analytics. Helps owners see which properties get more attention.
   Can be used for "Popular Properties" feature.
*/
```

---

Next: See `BACKEND_TESTING.md` for Postman testing guide.
