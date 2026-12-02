import os
import sys
sys.path.append('python-backend')

os.environ['GEMINI_API_KEY'] = 'AIzaSyA2ZpSH51nOgtEc_60RdBj-DaLT76sf_BA'

from app.llm_agent import get_llm_agent

test_user = {
    "full_name": "John Doe",
    "role": "student", 
    "sector": "technology",
    "skills": ["Python", "JavaScript"],
    "interests": ["AI", "Startups"],
    "looking_for": ["job_opportunities"]
}

llm = get_llm_agent()

# Test specific questions
questions = [
    "What programming languages should I learn?",
    "How do I prepare for technical interviews?",
    "Should I apply for internships or full-time jobs?",
    "What's the best way to build a portfolio?"
]

for q in questions:
    print(f"Q: {q}")
    response = llm.chat(q, test_user)
    print(f"A: {response}\n")
    print("-" * 50)