# CampusNest Backend - Postman Testing Guide (PHASE 2)

## 📬 How to Test APIs with Postman

### Step 1: Install Postman
1. Download from: https://www.postman.com/downloads/
2. Create a free account (optional but recommended)
3. Open Postman application

### Step 2: Create a New Collection
1. Click "New" → "Collection"
2. Name it: "CampusNest API"
3. Add description: "CampusNest Backend API Testing"

---

## 🧪 TEST ENDPOINTS

### 1️⃣ Test Server Status

**Request:**
```
Method: GET
URL: http://localhost:5000/
```

**Expected Response (200 OK):**
```json
{
  "success": true,
  "message": "CampusNest API is running successfully! 🚀",
  "version": "1.0.0",
  "endpoints": {
    "auth": "/api/auth",
    "properties": "/api/properties"
  }
}
```

**For Viva:**
- Q: What does status 200 mean?
- A: Success - Request was successful and server responded correctly.

---

### 2️⃣ User Registration (Student)

**Request:**
```
Method: POST
URL: http://localhost:5000/api/auth/register
Headers: 
  Content-Type: application/json
Body (raw JSON):
{
  "fullName": "Rahul Kumar",
  "email": "rahul.student@example.com",
  "password": "student123",
  "phoneNumber": "9876543210",
  "role": "Student"
}
```

**Expected Response (201 Created):**
```json
{
  "success": true,
  "message": "Registration successful! Welcome to CampusNest",
  "data": {
    "user": {
      "id": "65f1a2b3c4d5e6f7g8h9i0j1",
      "fullName": "Rahul Kumar",
      "email": "rahul.student@example.com",
      "phoneNumber": "9876543210",
      "role": "Student",
      "profilePicture": "https://via.placeholder.com/150",
      "isVerified": false,
      "createdAt": "2024-12-13T10:30:00.000Z"
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "tokenType": "Bearer"
  }
}
```

**💾 Save the Token:**
1. Copy the `token` value from response
2. We'll use this in protected routes

**Test Validation Errors:**
Try registering without email:
```json
{
  "fullName": "Test User",
  "password": "test123",
  "phoneNumber": "9876543210"
}
```

Expected Response (400 Bad Request):
```json
{
  "success": false,
  "message": "Please provide all required fields",
  "requiredFields": ["fullName", "email", "password", "phoneNumber"]
}
```

---

### 3️⃣ User Registration (Owner)

**Request:**
```
Method: POST
URL: http://localhost:5000/api/auth/register
Body (raw JSON):
{
  "fullName": "Priya Sharma",
  "email": "priya.owner@example.com",
  "password": "owner123",
  "phoneNumber": "9876543211",
  "role": "Owner"
}
```

**💾 Save this token too** - You'll need it for owner routes.

---

### 4️⃣ User Registration (Admin)

**Request:**
```
Method: POST
URL: http://localhost:5000/api/auth/register
Body (raw JSON):
{
  "fullName": "Admin User",
  "email": "admin@campusnest.com",
  "password": "admin123",
  "phoneNumber": "9876543212",
  "role": "Admin"
}
```

**💾 Save this token too** - You'll need it for admin routes.

---

### 5️⃣ User Login

**Request:**
```
Method: POST
URL: http://localhost:5000/api/auth/login
Body (raw JSON):
{
  "email": "rahul.student@example.com",
  "password": "student123"
}
```

**Expected Response (200 OK):**
```json
{
  "success": true,
  "message": "Login successful!",
  "data": {
    "user": {
      "id": "65f1a2b3c4d5e6f7g8h9i0j1",
      "fullName": "Rahul Kumar",
      "email": "rahul.student@example.com",
      "role": "Student",
      ...
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "tokenType": "Bearer"
  }
}
```

**Test Wrong Password:**
```json
{
  "email": "rahul.student@example.com",
  "password": "wrongpassword"
}
```

Expected Response (401 Unauthorized):
```json
{
  "success": false,
  "message": "Invalid email or password"
}
```

**For Viva:**
- Q: Why don't we specify "wrong password" vs "email doesn't exist"?
- A: Security. Prevents account enumeration - attackers can't test which emails exist.

---

### 6️⃣ Get Current User (Protected Route)

**Request:**
```
Method: GET
URL: http://localhost:5000/api/auth/me
Headers:
  Authorization: Bearer YOUR_TOKEN_HERE
```

**⚠️ IMPORTANT: How to Add Authorization Header in Postman:**
1. Click on "Authorization" tab below the URL
2. Type: Select "Bearer Token"
3. Token: Paste your token (the long string you saved)
4. OR manually add header:
   - Key: `Authorization`
   - Value: `Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...`

**Expected Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "user": {
      "id": "65f1a2b3c4d5e6f7g8h9i0j1",
      "fullName": "Rahul Kumar",
      "email": "rahul.student@example.com",
      "role": "Student",
      ...
    }
  }
}
```

**Test Without Token:**
Don't add Authorization header.

Expected Response (401 Unauthorized):
```json
{
  "success": false,
  "message": "Access denied. No token provided."
}
```

---

### 7️⃣ Add Property (Owner Only)

**Request:**
```
Method: POST
URL: http://localhost:5000/api/properties
Headers:
  Authorization: Bearer OWNER_TOKEN_HERE
Body (raw JSON):
{
  "propertyTitle": "Comfortable PG Near University",
  "propertyDescription": "Spacious rooms with all amenities. Just 2 km from university campus. Quiet neighborhood perfect for studies.",
  "propertyType": "PG",
  "rentAmount": 8000,
  "securityDeposit": 16000,
  "address": {
    "street": "123 MG Road",
    "area": "Koramangala",
    "city": "Bangalore",
    "state": "Karnataka",
    "pincode": "560034"
  },
  "facilities": ["WiFi", "AC", "Attached Bathroom", "Meals", "Laundry"],
  "propertyImages": [
    "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=400",
    "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=400"
  ],
  "totalRooms": 10,
  "availableRooms": 10,
  "accommodationType": "Boys",
  "foodIncluded": true,
  "mealType": "All Meals"
}
```

**Expected Response (201 Created):**
```json
{
  "success": true,
  "message": "Property added successfully! Pending admin approval.",
  "data": {
    "property": {
      "_id": "65f1a2b3c4d5e6f7g8h9i0j2",
      "propertyTitle": "Comfortable PG Near University",
      "verificationStatus": "Pending",
      "ownerId": {
        "fullName": "Priya Sharma",
        "email": "priya.owner@example.com",
        ...
      },
      ...
    }
  }
}
```

**Test as Student (Should Fail):**
Use Student token instead of Owner token.

Expected Response (403 Forbidden):
```json
{
  "success": false,
  "message": "Access denied. Owner role required.",
  "userRole": "Student"
}
```

**Add More Properties:**
Create 2-3 more properties in different cities for testing search.

---

### 8️⃣ Get All Properties (Public)

**Request:**
```
Method: GET
URL: http://localhost:5000/api/properties
No Authorization needed (public route)
```

**Expected Response (200 OK):**
```json
{
  "success": true,
  "count": 0,
  "data": {
    "properties": []
  }
}
```

**⚠️ Why Empty?**
Because properties need admin approval first! They're in "Pending" status.

---

### 9️⃣ Search Properties by City

**Request:**
```
Method: GET
URL: http://localhost:5000/api/properties?city=Bangalore
```

**Query Parameters:**
- `city`: Bangalore
- `type`: PG
- `minRent`: 5000
- `maxRent`: 15000
- `accommodationType`: Boys

**Example with Multiple Filters:**
```
http://localhost:5000/api/properties?city=Bangalore&type=PG&minRent=5000&maxRent=15000&accommodationType=Boys
```

---

### 🔟 Get Owner's Properties

**Request:**
```
Method: GET
URL: http://localhost:5000/api/properties/owner/my-properties
Headers:
  Authorization: Bearer OWNER_TOKEN_HERE
```

**Expected Response:**
Shows all properties added by this owner (Pending, Approved, Rejected).

---

### 1️⃣1️⃣ Get Single Property

**Request:**
```
Method: GET
URL: http://localhost:5000/api/properties/PROPERTY_ID_HERE
```

Replace `PROPERTY_ID_HERE` with actual property ID from previous response.

Example:
```
http://localhost:5000/api/properties/65f1a2b3c4d5e6f7g8h9i0j2
```

---

### 1️⃣2️⃣ Update Property (Owner)

**Request:**
```
Method: PUT
URL: http://localhost:5000/api/properties/PROPERTY_ID_HERE
Headers:
  Authorization: Bearer OWNER_TOKEN_HERE
Body (raw JSON):
{
  "rentAmount": 9000,
  "availableRooms": 8,
  "facilities": ["WiFi", "AC", "Attached Bathroom", "Meals", "Laundry", "Parking"]
}
```

**Note:** Only owner of the property can update it.

---

### 1️⃣3️⃣ Delete Property (Owner)

**Request:**
```
Method: DELETE
URL: http://localhost:5000/api/properties/PROPERTY_ID_HERE
Headers:
  Authorization: Bearer OWNER_TOKEN_HERE
```

**Expected Response (200 OK):**
```json
{
  "success": true,
  "message": "Property deleted successfully"
}
```

---

### 1️⃣4️⃣ Get Pending Properties (Admin Only)

**Request:**
```
Method: GET
URL: http://localhost:5000/api/properties/admin/pending
Headers:
  Authorization: Bearer ADMIN_TOKEN_HERE
```

**Expected Response:**
List of all properties with status "Pending".

---

### 1️⃣5️⃣ Approve Property (Admin Only)

**Request:**
```
Method: PATCH
URL: http://localhost:5000/api/properties/admin/PROPERTY_ID_HERE/verify
Headers:
  Authorization: Bearer ADMIN_TOKEN_HERE
Body (raw JSON):
{
  "verificationStatus": "Approved"
}
```

**Expected Response (200 OK):**
```json
{
  "success": true,
  "message": "Property approved successfully",
  "data": {
    "property": {
      ...
      "verificationStatus": "Approved"
    }
  }
}
```

**Now test GET /api/properties again** - You should see the approved property!

---

### 1️⃣6️⃣ Reject Property (Admin Only)

**Request:**
```
Method: PATCH
URL: http://localhost:5000/api/properties/admin/PROPERTY_ID_HERE/verify
Headers:
  Authorization: Bearer ADMIN_TOKEN_HERE
Body (raw JSON):
{
  "verificationStatus": "Rejected",
  "rejectionReason": "Images are not clear. Please upload better quality images."
}
```

---

## 📝 Postman Tips for Viva

### 1. Environment Variables
Instead of copying token every time:
1. Create environment "CampusNest Local"
2. Add variables:
   - `base_url`: http://localhost:5000
   - `student_token`: (paste token)
   - `owner_token`: (paste token)
   - `admin_token`: (paste token)

3. Use in requests:
   - URL: `{{base_url}}/api/auth/login`
   - Authorization: `Bearer {{owner_token}}`

### 2. Test Scripts
Add to "Tests" tab in Postman to auto-save tokens:

```javascript
// Auto-save token after login/register
if (pm.response.code === 200 || pm.response.code === 201) {
  var jsonData = pm.response.json();
  if (jsonData.data && jsonData.data.token) {
    pm.environment.set("auth_token", jsonData.data.token);
  }
}
```

### 3. Common Status Codes

| Code | Meaning | When? |
|------|---------|-------|
| 200 | OK | Successful GET, PUT, DELETE |
| 201 | Created | Successful POST (new resource) |
| 400 | Bad Request | Validation error, missing fields |
| 401 | Unauthorized | No token or invalid token |
| 403 | Forbidden | Valid token but wrong role |
| 404 | Not Found | Resource doesn't exist |
| 409 | Conflict | Duplicate entry (email exists) |
| 500 | Server Error | Something went wrong on server |

---

## 🎯 Complete Testing Flow

**Test this sequence for your Viva:**

1. ✅ Test server status (GET /)
2. ✅ Register as Owner
3. ✅ Login as Owner
4. ✅ Add property (will be Pending)
5. ✅ Get my properties as Owner
6. ✅ Try to get all properties (should be empty - not approved)
7. ✅ Register as Admin
8. ✅ Get pending properties as Admin
9. ✅ Approve the property as Admin
10. ✅ Get all properties (now you'll see the approved property)
11. ✅ Register as Student
12. ✅ Search properties by city
13. ✅ Get single property details
14. ✅ Test error cases (wrong password, no token, wrong role)

---

## 🐛 Common Issues & Solutions

### Issue: "Cannot connect to server"
**Solution:**
- Make sure backend server is running (`npm run dev`)
- Check if port 5000 is not blocked

### Issue: "Validation Error: Email is required"
**Solution:**
- Check Body is set to "raw" and type is "JSON"
- Verify JSON syntax (use JSON validator)

### Issue: "Invalid token"
**Solution:**
- Token might be expired (valid for 7 days)
- Login again to get fresh token
- Make sure there's no extra space in Authorization header

### Issue: "User with this email already exists"
**Solution:**
- Use different email
- Or delete user from MongoDB and retry

### Issue: "MongoDB connection failed"
**Solution:**
- Check MONGODB_URI in .env file
- Verify MongoDB Atlas is accessible
- Check network/firewall settings

---

## 📚 For Viva Preparation

**Key Concepts to Explain:**

1. **RESTful API**: What it is and why we use it
2. **HTTP Methods**: GET, POST, PUT, DELETE and their purposes
3. **Status Codes**: Common codes and their meanings
4. **Authentication Flow**: How JWT works
5. **Middleware**: What is middleware and why we use it
6. **Request/Response Cycle**: How data flows
7. **Validation**: Why we validate data
8. **Error Handling**: Try-catch blocks and their importance

**Sample Viva Questions:**

Q: How does JWT authentication work in our app?
A: User logs in → Server generates JWT with user ID → Server sends token to client → Client stores token → Client sends token in Authorization header for protected routes → Server verifies token → Server allows access if valid.

Q: What is the difference between authentication and authorization?
A: Authentication = Who are you? (Login verifies identity)
   Authorization = What can you do? (Role checks permissions)

Q: Why do we use async/await?
A: Database operations are asynchronous. Async/await makes code cleaner and easier to read than promises/callbacks.

Q: What is middleware in Express?
A: Functions that execute between receiving request and sending response. Used for authentication, validation, logging, etc.
