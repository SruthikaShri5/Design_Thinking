# Create Account Not Working - Troubleshooting Guide

## Quick Fix Steps

### Step 1: Check Backend is Running
```bash
cd python-backend
python -m uvicorn app.main:app --reload --port 8000
```

Visit http://localhost:8000/docs - you should see the API documentation.

### Step 2: Test Backend Directly
```bash
# Run the test script
python test_registration.py
```

### Step 3: Check Browser Console
1. Open browser (Chrome/Edge)
2. Press F12 to open Developer Tools
3. Go to Console tab
4. Try to create account
5. Look for error messages

### Step 4: Check Network Tab
1. Press F12
2. Go to Network tab
3. Try to create account
4. Look for the `/api/auth/register` request
5. Check the status code and response

## Common Issues & Solutions

### Issue 1: "Connection error. Please check if backend is running"

**Cause:** Backend is not running or not accessible

**Solution:**
```bash
cd python-backend
python -m uvicorn app.main:app --reload --port 8000
```

Verify at: http://localhost:8000/docs

### Issue 2: "Email already registered"

**Cause:** User with that email already exists

**Solution:**
- Use a different email address
- Or delete the existing user from database

To delete from database:
```bash
cd python-backend/app
# Delete the database file and restart
del rootsreconnect.db
# Restart backend
```

### Issue 3: 422 Unprocessable Entity

**Cause:** Missing required fields or wrong data format

**Solution:**
- Make sure all fields are filled:
  - Full Name
  - Email
  - Password
  - Confirm Password (must match)
- Check browser console for exact error

### Issue 4: CORS Error

**Cause:** Frontend and backend not communicating properly

**Solution:**
1. Make sure backend has CORS enabled (already configured)
2. Make sure frontend proxy is set in package.json:
   ```json
   "proxy": "http://localhost:8000"
   ```
3. Restart both frontend and backend

### Issue 5: Nothing Happens When Clicking "Create Account"

**Cause:** JavaScript error or validation failing

**Solution:**
1. Check browser console (F12) for errors
2. Make sure all required fields are filled
3. Make sure passwords match
4. Try refreshing the page

## Debug Mode

The Auth component now has console logging. Check browser console for:
- "Sending registration data:" - Shows what's being sent
- "Registration response status:" - Shows HTTP status code
- "Registration error response:" - Shows error details

## Manual Test

### Using Browser Console
```javascript
// Open browser console (F12) and run:
fetch('/api/auth/register', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    email: 'test@example.com',
    password: 'test123',
    full_name: 'Test User',
    role: 'student',
    sector: 'technology',
    graduation_year: 2020,
    skills: ['Python'],
    interests: ['AI'],
    looking_for: ['networking'],
    company: '',
    position: ''
  })
})
.then(r => r.json())
.then(d => console.log('Success:', d))
.catch(e => console.error('Error:', e));
```

### Using curl
```bash
curl -X POST http://localhost:8000/api/auth/register \
  -H "Content-Type: application/json" \
  -d "{\"email\":\"test@example.com\",\"password\":\"test123\",\"full_name\":\"Test User\",\"role\":\"student\",\"sector\":\"technology\",\"graduation_year\":2020,\"skills\":[\"Python\"],\"interests\":[\"AI\"],\"looking_for\":[\"networking\"],\"company\":\"\",\"position\":\"\"}"
```

## What Was Fixed

1. ✅ Added explicit field mapping in registration
2. ✅ Added console logging for debugging
3. ✅ Added validation for full_name in nextStep
4. ✅ Ensured all required fields are sent to backend
5. ✅ Added company and position fields (empty strings)

## Expected Flow

1. Click "Create New Account"
2. Fill in:
   - Full Name ✓
   - Email ✓
   - Password ✓
   - Confirm Password ✓
   - Role (default: student) ✓
3. Click "Continue"
4. Fill in profile:
   - Sector (default: technology) ✓
   - Graduation Year (default: 2020) ✓
   - Skills (optional)
   - Interests (optional)
   - Looking for (optional)
5. Click "Create Account"
6. Should see: "Account created! Logging you in..."
7. Should see: "Welcome to RootsReconnect!"
8. Should redirect to dashboard

## Verification Checklist

- [ ] Backend running on port 8000
- [ ] Frontend running on port 3000
- [ ] Can access http://localhost:8000/docs
- [ ] Can access http://localhost:3000
- [ ] Browser console shows no errors
- [ ] Network tab shows 200 status for registration
- [ ] Token stored in localStorage after registration
- [ ] Redirected to dashboard

## Still Not Working?

1. **Clear everything and restart:**
   ```bash
   # Stop both frontend and backend
   # Clear browser cache and localStorage
   # Delete database
   cd python-backend/app
   del rootsreconnect.db
   
   # Restart backend
   cd ..
   python -m uvicorn app.main:app --reload --port 8000
   
   # Restart frontend (in new terminal)
   cd frontend-react
   npm start
   ```

2. **Check Python dependencies:**
   ```bash
   cd python-backend
   pip install -r requirements.txt
   ```

3. **Check Node dependencies:**
   ```bash
   cd frontend-react
   npm install
   ```

4. **Try the HTML version:**
   - Open `auth.html` directly in browser
   - Try registering there
   - If it works, issue is in React app
   - If it doesn't work, issue is in backend

## Get Help

If still not working, provide:
1. Browser console errors (F12 → Console)
2. Network tab details (F12 → Network → /api/auth/register)
3. Backend terminal output
4. What step fails (Continue button or Create Account button?)
