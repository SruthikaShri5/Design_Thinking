import os
import sys
sys.path.append('python-backend')

# Set environment variable for testing
os.environ['GEMINI_API_KEY'] = 'AIzaSyA2ZpSH51nOgtEc_60RdBj-DaLT76sf_BA'

try:
    from app.llm_agent import get_llm_agent
    
    print("Testing LLM Integration...")
    
    test_user = {
        "full_name": "Test User",
        "role": "student", 
        "sector": "technology",
        "skills": ["Python", "JavaScript"],
        "interests": ["AI", "Startups"],
        "looking_for": ["job_opportunities"]
    }
    
    llm = get_llm_agent()
    print(f"Provider: {llm.provider}")
    
    response = llm.chat("How can I improve my career prospects?", test_user)
    print(f"Response: {response[:100]}...")
    
    print("SUCCESS! LLM is working!")
    
except Exception as e:
    print(f"Error: {e}")