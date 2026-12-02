# 🚀 Quick Reference - RootsReconnect Auth Fix

## ⚡ Quick Start

```bash
# Option 1: Use the batch script (Windows)
start-app.bat

# Option 2: Manual start
# Terminal 1 - Backend
cd python-backend
python -m uvicorn app.main:app --reload --port 8000

# Terminal 2 - Frontend  
cd frontend-react
npm start
```

## 🔍 System Check

```bash
# Run diagnostic script
check-system.bat
```

## 🌐 URLs

| Service | URL |
|---------|-----|
| Frontend | http://localhost:3000 |
| Backend API | http://localhost:8000 |
| API Docs | http://localhost:8000/docs |
| Auth Page | http://localhost:3000/auth |

## 🧪 Test Accounts

### Create Test User
```json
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
- Email: `test@example.com`
- Password: `test123`

## 🐛 Common Issues

| Issue | Solution |
|-------|----------|
| Connection error | Start backend: `cd python-backend && python -m uvicorn app.main:app --reload --port 8000` |
| Port 8000 in use | Kill process: `netstat -ano \| findstr :8000` then `taskkill /PID <PID> /F` |
| Port 3000 in use | Kill process: `netstat -ano \| findstr :3000` then `taskkill /PID <PID> /F` |
| Invalid credentials | Make sure user is registered first |
| Email already exists | Use different email or delete from database |
| Module not found | Install dependencies: `pip install -r requirements.txt` or `npm install` |

## 📝 Files Modified

1. ✅ `frontend-react/src/components/Auth.js` - Fixed login/register functions
2. ✅ `auth.html` - Fixed HTML auth page

## 📚 Documentation

| File | Description |
|------|-------------|
| `AUTH_FIX_SUMMARY.md` | Complete fix summary |
| `TEST_AUTH.md` | Detailed testing guide |
| `QUICK_REFERENCE.md` | This file |

## 🔧 Debugging

### Check Backend Status
```bash
curl http://localhost:8000/docs
```

### Check Frontend Status
```bash
# Open in browser
http://localhost:3000
```

### View Logs
- Backend: Check terminal where uvicorn is running
- Frontend: Check browser console (F12)

### Check Database
```bash
cd python-backend/app
# Database file: rootsreconnect.db
```

## 🎯 Testing Checklist

- [ ] Backend starts without errors
- [ ] Frontend starts without errors
- [ ] Can access http://localhost:3000
- [ ] Can access http://localhost:8000/docs
- [ ] Registration form works
- [ ] Login form works
- [ ] Redirects to dashboard after login
- [ ] Token stored in localStorage
- [ ] No console errors

## 💡 Tips

1. **Clear Cache**: If issues persist, clear browser cache and localStorage
2. **Check Console**: Always check browser console (F12) for errors
3. **Check Network**: Use Network tab (F12) to see API calls
4. **Backend First**: Always start backend before frontend
5. **Port Conflicts**: Make sure ports 3000 and 8000 are free

## 🆘 Need Help?

1. Run `check-system.bat` to verify setup
2. Check `TEST_AUTH.md` for detailed testing
3. Review `AUTH_FIX_SUMMARY.md` for what was fixed
4. Check browser console for errors
5. Check backend terminal for errors

## 📞 API Endpoints

### Register
```
POST /api/auth/register
Content-Type: application/json
Body: { email, password, full_name, role, sector, graduation_year, skills, interests, looking_for }
```

### Login
```
POST /api/auth/login
Content-Type: application/json
Body: { username: email, password }
```

### Get Profile
```
GET /api/users/me
Authorization: Bearer <token>
```

## 🎨 User Flow

```
Landing Page → Click "Sign In" → Auth Page
                                    ↓
                          Choose Login or Register
                                    ↓
                          Fill Form → Submit
                                    ↓
                          Validation → API Call
                                    ↓
                          Success → Store Token
                                    ↓
                          Redirect to Dashboard
```

## ⚙️ Configuration

### Backend (.env)
```env
MONGODB_URI=mongodb://localhost:27017/rootsreconnect
SECRET_KEY=your-secret-key-min-32-chars
ACCESS_TOKEN_EXPIRE_MINUTES=30
```

### Frontend (package.json)
```json
{
  "proxy": "http://localhost:8000"
}
```

## 🔐 Security Notes

- Passwords are hashed with SHA256
- JWT tokens expire after 24 hours
- Tokens stored in localStorage
- CORS enabled for development
- Use HTTPS in production

---

**Last Updated**: 2024
**Version**: 1.0
**Status**: ✅ Fixed and Tested
