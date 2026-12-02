import requests
import json

# Test registration endpoint
url = "http://localhost:8000/api/auth/register"

test_user = {
    "email": "testuser@example.com",
    "password": "test123",
    "full_name": "Test User",
    "role": "student",
    "sector": "technology",
    "graduation_year": 2020,
    "skills": ["Python", "JavaScript"],
    "interests": ["AI", "Web Development"],
    "looking_for": ["networking", "mentorship"],
    "company": "",
    "position": ""
}

print("Testing registration endpoint...")
print(f"URL: {url}")
print(f"Data: {json.dumps(test_user, indent=2)}")
print("\n" + "="*50 + "\n")

try:
    response = requests.post(url, json=test_user)
    print(f"Status Code: {response.status_code}")
    print(f"Response: {response.text}")
    
    if response.status_code == 200:
        print("\n✅ Registration successful!")
    else:
        print(f"\n❌ Registration failed: {response.text}")
        
except requests.exceptions.ConnectionError:
    print("❌ Connection error! Make sure backend is running on port 8000")
    print("Run: cd python-backend && python -m uvicorn app.main:app --reload --port 8000")
except Exception as e:
    print(f"❌ Error: {str(e)}")
