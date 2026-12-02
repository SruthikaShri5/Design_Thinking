# Authentication Fix - Testing Guide

## What Was Fixed

### 1. React Auth Component (`frontend-react/src/components/Auth.js`)
- Added validation checks before API calls
- Improved error handling with detailed error messages
- Added console logging for debugging
- Fixed empty field handling for skills and interests
- Added user feedback for connection errors

### 2. HTML Auth Page (`auth.html`)
- Added validation for empty fields
- Improved error messages
- Added role field to registration (defaults to 'student')
- Better error handling with backend connection checks

## How to Test

### Step 1: Start the Backend
```bash
cd python-backend
python -m uvicorn app.main:app --reload --port 8000
```

Verify backend is running by visiting: http://localhost:8000/docs

### Step 2: Start the React Frontend
```bash
cd frontend-react
npm start
```

The app should open at: http://localhost:3000

### Step 3: Test Registration

1. Click "Get Started Free" or "Sign In" button
2. Click "Create New Account"
3. Fill in the form:
   - Full Name: Test User
   - Email: test@example.com
   - Password: test123
   - Confirm Password: test123
   - Role: Student (default)
4. Click "Continue"
5. Fill in profile details:
   - Sector: Technology
   - Graduation Year: 2020
   - Skills: Python, JavaScript
   - Interests: AI, Web Development
   - Check some "Looking for" options
6. Click "Create Account"

### Step 4: Test Login

1. Go to auth page
2. Click "Sign In" if on welcome screen
3. Enter:
   - Email: test@example.com
   - Password: test123
4. Click "Sign In"

## Common Issues & Solutions

### Issue: "Connection error. Please check if backend is running"
**Solution:** Make sure the backend is running on port 8000
```bash
cd python-backend
python -m uvicorn app.main:app --reload --port 8000
```

### Issue: "Invalid credentials"
**Solution:** 
- Make sure you registered first
- Check that email and password are correct
- Passwords are case-sensitive

### Issue: "Email already registered"
**Solution:** Use a different email or delete the existing user from the database

### Issue: Buttons not responding
**Solution:**
- Check browser console for errors (F12)
- Make sure JavaScript is enabled
- Clear browser cache and reload

## API Endpoints

### Register
```
POST http://localhost:8000/api/auth/register
Content-Type: application/json

{
  "email": "test@example.com",
  "password": "test123",
  "full_name": "Test User",
  "role": "student",
  "sector": "technology",
  "graduation_year": 2020,
  "skills": ["Python", "JavaScript"],
  "interests": ["AI", "Web Development"],
  "looking_for": ["networking", "mentorship"]
}
```

### Login
```
POST http://localhost:8000/api/auth/login
Content-Type: application/json

{
  "username": "test@example.com",
  "password": "test123"
}
```

## Verification

After successful login, you should:
1. Be redirected to the dashboard
2. See your profile information
3. Have a token stored in localStorage
4. Be able to access protected routes

## Debug Tips

1. **Check Browser Console** (F12 → Console tab)
   - Look for error messages
   - Check network requests

2. **Check Network Tab** (F12 → Network tab)
   - See if API calls are being made
   - Check response status codes
   - View request/response data

3. **Check Backend Logs**
   - Look at terminal where backend is running
   - Check for error messages

4. **Test Backend Directly**
   - Visit http://localhost:8000/docs
   - Try API endpoints using Swagger UI

## Success Indicators

✅ Backend running on port 8000
✅ Frontend running on port 3000
✅ Registration creates new user
✅ Login returns access token
✅ Redirects to dashboard after login
✅ No console errors
✅ Network requests return 200 status
