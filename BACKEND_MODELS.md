# CampusNest Backend - Database Models

## 📊 PHASE 1: Mongoose Models

Create a `models` folder in your backend directory and add these files:

---

## 👤 User.js - User Schema with Roles

Create `models/User.js`:

```javascript
// ============================================
// USER MODEL - AUTHENTICATION & ROLES
// Purpose: Define User schema for Students, Owners, and Admins
// ============================================

const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

/**
 * User Schema Definition
 * Stores information about all users in the system
 * Supports 3 roles: Student, Owner, Admin
 */
const userSchema = new mongoose.Schema(
  {
    // Full name of the user
    fullName: {
      type: String,
      required: [true, 'Full name is required'], // Validation message
      trim: true, // Remove whitespace from both ends
      minlength: [3, 'Name must be at least 3 characters'],
      maxlength: [50, 'Name cannot exceed 50 characters']
    },

    // Email address (must be unique)
    email: {
      type: String,
      required: [true, 'Email is required'],
      unique: true, // No two users can have the same email
      lowercase: true, // Convert to lowercase before saving
      trim: true,
      // Email validation using regex
      match: [
        /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
        'Please provide a valid email address'
      ]
    },

    // Password (will be hashed before saving)
    password: {
      type: String,
      required: [true, 'Password is required'],
      minlength: [6, 'Password must be at least 6 characters'],
      // Never return password in queries by default
      select: false
    },

    // Phone number for contact
    phoneNumber: {
      type: String,
      required: [true, 'Phone number is required'],
      trim: true,
      match: [
        /^[0-9]{10}$/,
        'Please provide a valid 10-digit phone number'
      ]
    },

    // User role determines access permissions
    role: {
      type: String,
      enum: {
        values: ['Student', 'Owner', 'Admin'], // Only these values allowed
        message: 'Role must be either Student, Owner, or Admin'
      },
      default: 'Student', // Default role for new registrations
      required: true
    },

    // Profile picture URL (optional)
    profilePicture: {
      type: String,
      default: 'https://via.placeholder.com/150' // Default avatar
    },

    // Account verification status
    isVerified: {
      type: Boolean,
      default: false // New accounts start as unverified
    },

    // Account active/inactive status
    isActive: {
      type: Boolean,
      default: true
    }
  },
  {
    // Automatically add createdAt and updatedAt timestamps
    timestamps: true,
    
    // Customize JSON output when converting to JSON
    toJSON: {
      // Transform function to remove sensitive data
      transform: function(doc, ret) {
        delete ret.password; // Never send password in response
        return ret;
      }
    }
  }
);

// ============================================
// PRE-SAVE MIDDLEWARE - PASSWORD HASHING
// ============================================

/**
 * Hash password before saving to database
 * This middleware runs automatically before every save operation
 * 
 * For Viva: Explain why we hash passwords
 * Answer: Storing plain text passwords is a security risk.
 * If database is compromised, attacker can't use the hashed passwords.
 */
userSchema.pre('save', async function(next) {
  try {
    // Only hash the password if it has been modified (or is new)
    if (!this.isModified('password')) {
      return next();
    }

    // Generate salt (random data added to password before hashing)
    // 10 is the cost factor - higher is more secure but slower
    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(this.password, saltRounds);

    // Replace plain text password with hashed version
    this.password = hashedPassword;
    
    console.log(`🔐 Password hashed for user: ${this.email}`);
    next();
    
  } catch (hashingError) {
    console.error('❌ Error hashing password:', hashingError);
    next(hashingError);
  }
});

// ============================================
// INSTANCE METHODS
// ============================================

/**
 * Compare provided password with stored hashed password
 * Used during login to verify credentials
 * 
 * @param {String} enteredPassword - Password entered by user during login
 * @returns {Boolean} - True if passwords match, false otherwise
 */
userSchema.methods.comparePassword = async function(enteredPassword) {
  try {
    // bcrypt.compare() hashes the entered password and compares with stored hash
    const isPasswordMatch = await bcrypt.compare(enteredPassword, this.password);
    return isPasswordMatch;
    
  } catch (comparisonError) {
    console.error('❌ Error comparing passwords:', comparisonError);
    return false;
  }
};

/**
 * Get user's public profile (without sensitive data)
 * Used when sending user data to frontend
 */
userSchema.methods.getPublicProfile = function() {
  return {
    id: this._id,
    fullName: this.fullName,
    email: this.email,
    phoneNumber: this.phoneNumber,
    role: this.role,
    profilePicture: this.profilePicture,
    isVerified: this.isVerified,
    createdAt: this.createdAt
  };
};

// ============================================
// STATIC METHODS
// ============================================

/**
 * Find user by email
 * Static method called on the model, not on instances
 */
userSchema.statics.findByEmail = async function(email) {
  try {
    // Use +password to include password field (normally excluded by select: false)
    const foundUser = await this.findOne({ email }).select('+password');
    return foundUser;
  } catch (findError) {
    console.error('❌ Error finding user by email:', findError);
    throw findError;
  }
};

/**
 * Find all users by role
 * Useful for admin dashboard to list all owners or students
 */
userSchema.statics.findByRole = async function(role) {
  try {
    const usersWithRole = await this.find({ role, isActive: true });
    return usersWithRole;
  } catch (findError) {
    console.error('❌ Error finding users by role:', findError);
    throw findError;
  }
};

// ============================================
// INDEXES FOR PERFORMANCE
// ============================================

// Create index on email for faster lookups
userSchema.index({ email: 1 });

// Create compound index for role-based queries
userSchema.index({ role: 1, isActive: 1 });

// ============================================
// MODEL EXPORT
// ============================================

/**
 * Create and export User model
 * Model name: 'User'
 * Collection name in MongoDB: 'users' (automatically pluralized and lowercased)
 */
const UserModel = mongoose.model('User', userSchema);

module.exports = UserModel;

// ============================================
// VIVA QUESTIONS & ANSWERS
// ============================================

/*
Q1: Why do we use 'select: false' for password field?
A: For security. By default, password won't be returned in queries.
   We must explicitly use .select('+password') when we need it (like during login).

Q2: What is the difference between instance methods and static methods?
A: Instance methods are called on document instances (e.g., user.comparePassword())
   Static methods are called on the model itself (e.g., User.findByEmail())

Q3: Why use pre-save middleware instead of hashing in the controller?
A: Separation of concerns. Model layer handles data integrity, controller handles request/response.
   Also, password will be hashed automatically wherever user.save() is called.

Q4: What is the purpose of 'timestamps: true'?
A: Mongoose automatically adds 'createdAt' and 'updatedAt' fields and manages them.

Q5: Why use bcrypt instead of simple hashing like MD5?
A: bcrypt is specifically designed for password hashing. It:
   - Adds salt automatically
   - Is intentionally slow to prevent brute force attacks
   - Uses adaptive hash function that can increase cost over time

Q6: What happens if we try to create a user with duplicate email?
A: MongoDB will throw a duplicate key error because email has unique: true.
   We need to handle this error in our controller.
*/
```

---

## 🏠 Property.js - Property Schema

Create `models/Property.js`:

```javascript
// ============================================
// PROPERTY MODEL - PG/HOSTEL LISTINGS
// Purpose: Store accommodation property details
// ============================================

const mongoose = require('mongoose');

/**
 * Property Schema Definition
 * Stores PG/Hostel listings posted by owners
 */
const propertySchema = new mongoose.Schema(
  {
    // Reference to the owner who posted this property
    // This creates a relationship between Property and User collections
    ownerId: {
      type: mongoose.Schema.Types.ObjectId, // MongoDB ObjectId type
      ref: 'User', // References the User model
      required: [true, 'Owner ID is required'],
      // Validate that referenced user is actually an Owner
      validate: {
        validator: async function(value) {
          const user = await mongoose.model('User').findById(value);
          return user && user.role === 'Owner';
        },
        message: 'Only users with Owner role can add properties'
      }
    },

    // Property title/name
    propertyTitle: {
      type: String,
      required: [true, 'Property title is required'],
      trim: true,
      minlength: [10, 'Title must be at least 10 characters'],
      maxlength: [100, 'Title cannot exceed 100 characters']
    },

    // Detailed description of the property
    propertyDescription: {
      type: String,
      required: [true, 'Property description is required'],
      trim: true,
      minlength: [30, 'Description must be at least 30 characters'],
      maxlength: [1000, 'Description cannot exceed 1000 characters']
    },

    // Property type
    propertyType: {
      type: String,
      enum: {
        values: ['PG', 'Hostel', 'Flat', 'Room'],
        message: 'Property type must be PG, Hostel, Flat, or Room'
      },
      required: [true, 'Property type is required']
    },

    // Monthly rent amount
    rentAmount: {
      type: Number,
      required: [true, 'Rent amount is required'],
      min: [500, 'Rent must be at least ₹500'],
      max: [100000, 'Rent cannot exceed ₹100,000']
    },

    // Security deposit (usually 1-3 months rent)
    securityDeposit: {
      type: Number,
      default: 0,
      min: [0, 'Security deposit cannot be negative']
    },

    // Complete address object
    address: {
      // Street address
      street: {
        type: String,
        required: [true, 'Street address is required'],
        trim: true
      },
      
      // Area/Locality
      area: {
        type: String,
        required: [true, 'Area is required'],
        trim: true
      },
      
      // City (used for search/filter)
      city: {
        type: String,
        required: [true, 'City is required'],
        trim: true,
        // Convert to title case for consistency
        set: function(value) {
          return value.charAt(0).toUpperCase() + value.slice(1).toLowerCase();
        }
      },
      
      // State
      state: {
        type: String,
        required: [true, 'State is required'],
        trim: true
      },
      
      // Pincode
      pincode: {
        type: String,
        required: [true, 'Pincode is required'],
        match: [/^[0-9]{6}$/, 'Please provide a valid 6-digit pincode']
      }
    },

    // Available facilities (amenities)
    facilities: {
      type: [String], // Array of strings
      default: [],
      // Common facilities
      enum: [
        'WiFi',
        'AC',
        'Attached Bathroom',
        'Parking',
        'Laundry',
        'Meals',
        'Power Backup',
        'Water Supply',
        'Security',
        'Gym',
        'Common Area',
        'Study Room'
      ]
    },

    // Property images (array of URLs)
    propertyImages: {
      type: [String], // Array of image URLs
      validate: {
        validator: function(imagesArray) {
          // Must have at least 1 image
          return imagesArray && imagesArray.length > 0;
        },
        message: 'At least one property image is required'
      },
      default: ['https://via.placeholder.com/400x300?text=Property+Image']
    },

    // Total number of rooms available
    totalRooms: {
      type: Number,
      required: [true, 'Total rooms count is required'],
      min: [1, 'Must have at least 1 room']
    },

    // Currently available rooms
    availableRooms: {
      type: Number,
      required: true,
      min: [0, 'Available rooms cannot be negative'],
      // Validation: available rooms cannot exceed total rooms
      validate: {
        validator: function(value) {
          return value <= this.totalRooms;
        },
        message: 'Available rooms cannot exceed total rooms'
      }
    },

    // Accommodation type (for students)
    accommodationType: {
      type: String,
      enum: ['Boys', 'Girls', 'Co-ed'],
      required: [true, 'Accommodation type is required']
    },

    // Food availability
    foodIncluded: {
      type: Boolean,
      default: false
    },

    // Meal type if food is included
    mealType: {
      type: String,
      enum: ['Breakfast', 'Lunch', 'Dinner', 'All Meals', 'None'],
      default: 'None'
    },

    // Property verification status (controlled by Admin)
    verificationStatus: {
      type: String,
      enum: ['Pending', 'Approved', 'Rejected'],
      default: 'Pending' // All new properties need admin approval
    },

    // Reason for rejection (if rejected by admin)
    rejectionReason: {
      type: String,
      default: null
    },

    // Property availability status
    isAvailable: {
      type: Boolean,
      default: true // Property is available for booking
    },

    // Number of views (for analytics)
    viewCount: {
      type: Number,
      default: 0
    }
  },
  {
    timestamps: true, // Adds createdAt and updatedAt
    
    // Virtual populate for owner details
    toJSON: { virtuals: true },
    toObject: { virtuals: true }
  }
);

// ============================================
// VIRTUAL PROPERTIES
// ============================================

/**
 * Virtual property to calculate occupancy rate
 * Not stored in database, calculated on-the-fly
 */
propertySchema.virtual('occupancyRate').get(function() {
  const occupiedRooms = this.totalRooms - this.availableRooms;
  const rate = (occupiedRooms / this.totalRooms) * 100;
  return Math.round(rate);
});

/**
 * Virtual property for full address string
 */
propertySchema.virtual('fullAddress').get(function() {
  return `${this.address.street}, ${this.address.area}, ${this.address.city}, ${this.address.state} - ${this.address.pincode}`;
});

// ============================================
// INSTANCE METHODS
// ============================================

/**
 * Increment view count when property is viewed
 */
propertySchema.methods.incrementViewCount = async function() {
  this.viewCount += 1;
  await this.save();
};

/**
 * Check if property has available rooms
 */
propertySchema.methods.hasAvailableRooms = function() {
  return this.availableRooms > 0 && this.isAvailable;
};

/**
 * Mark room as booked (decrease available rooms)
 */
propertySchema.methods.bookRoom = async function() {
  if (this.availableRooms > 0) {
    this.availableRooms -= 1;
    await this.save();
    return true;
  }
  return false;
};

// ============================================
// STATIC METHODS
// ============================================

/**
 * Find properties by city (for search functionality)
 */
propertySchema.statics.findByCity = async function(cityName) {
  try {
    const propertiesInCity = await this.find({
      'address.city': new RegExp(cityName, 'i'), // Case-insensitive search
      verificationStatus: 'Approved',
      isAvailable: true
    }).populate('ownerId', 'fullName email phoneNumber'); // Include owner details
    
    return propertiesInCity;
  } catch (searchError) {
    console.error('❌ Error finding properties by city:', searchError);
    throw searchError;
  }
};

/**
 * Find pending properties (for admin approval)
 */
propertySchema.statics.findPendingProperties = async function() {
  return await this.find({ verificationStatus: 'Pending' })
    .populate('ownerId', 'fullName email phoneNumber')
    .sort({ createdAt: -1 }); // Newest first
};

/**
 * Find properties by owner
 */
propertySchema.statics.findByOwner = async function(ownerId) {
  return await this.find({ ownerId })
    .sort({ createdAt: -1 });
};

// ============================================
// INDEXES FOR PERFORMANCE
// ============================================

// Index for city-based searches
propertySchema.index({ 'address.city': 1 });

// Index for verification status (admin queries)
propertySchema.index({ verificationStatus: 1 });

// Compound index for common queries
propertySchema.index({ verificationStatus: 1, isAvailable: 1 });

// Index for owner-based queries
propertySchema.index({ ownerId: 1 });

// ============================================
// MODEL EXPORT
// ============================================

const PropertyModel = mongoose.model('Property', propertySchema);

module.exports = PropertyModel;

// ============================================
// VIVA QUESTIONS & ANSWERS
// ============================================

/*
Q1: What is mongoose.Schema.Types.ObjectId and why use it?
A: It's a special data type for referencing other documents (like foreign key in SQL).
   Allows us to link properties to their owners.

Q2: What does 'ref: User' do?
A: It tells Mongoose which model the ObjectId refers to.
   Enables populate() to fetch complete owner details.

Q3: What is the difference between virtual properties and regular fields?
A: Virtual properties are computed on-the-fly and not stored in database.
   Saves storage space for calculated values.

Q4: Why validate that ownerId belongs to an Owner role user?
A: Data integrity. Only users with Owner role should be able to add properties.

Q5: What is populate() used for?
A: It replaces the ObjectId reference with the actual document from the referenced collection.
   Similar to JOIN in SQL databases.

Q6: Why use enum for facilities array?
A: Ensures only predefined facilities can be added, maintaining data consistency.

Q7: What happens to a property when owner deletes their account?
A: Depends on implementation. We can either:
   - Delete all properties (cascade delete)
   - Keep properties but mark owner as deleted
   - Transfer properties to admin
*/
```

## 🧪 Testing Models

You can test models in a separate test file or in Node REPL:

```javascript
// test-models.js
const mongoose = require('mongoose');
const User = require('./models/User');
const Property = require('./models/Property');

// Connect to MongoDB
mongoose.connect(process.env.MONGODB_URI);

// Test User model
async function testUserModel() {
  const testUser = new User({
    fullName: 'Test Owner',
    email: 'owner@test.com',
    password: 'password123',
    phoneNumber: '9876543210',
    role: 'Owner'
  });
  
  await testUser.save();
  console.log('✅ User created:', testUser.getPublicProfile());
}

// Run test
testUserModel().then(() => mongoose.connection.close());
```

---

Next: Continue to `BACKEND_ROUTES.md` for API endpoints implementation.
