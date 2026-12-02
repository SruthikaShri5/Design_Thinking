import requests
import json

def test_backend():
    print("Testing RootsReconnect Backend...")
    print("=" * 40)
    
    # Test 1: Backend health
    try:
        response = requests.get("http://localhost:8000/docs", timeout=5)
        if response.status_code == 200:
            print("✅ Backend is running on port 8000")
        else:
            print("❌ Backend responded but with error")
    except:
        print("❌ Backend is NOT running on port 8000")
        print("   Run: cd python-backend && python -m uvicorn app.main:app --reload --port 8000")
        return
    
    # Test 2: LLM Chat (requires login token)
    print("\n🤖 Testing LLM Chat...")
    print("Note: This requires a valid login token")
    
    # You would need to get a real token by logging in first
    # For now, just show the endpoint
    print("Endpoint: POST http://localhost:8000/api/agent/chat")
    print("Headers: Authorization: Bearer YOUR_TOKEN")
    print("Body: {\"message\": \"How are you?\"}")
    
    print("\n💡 To get a token:")
    print("1. Register/login through the frontend")
    print("2. Check browser localStorage for 'token'")
    print("3. Use that token for API calls")

if __name__ == "__main__":
    test_backend()