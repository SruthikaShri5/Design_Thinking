"""
Test LLM Integration for RootsReconnect
Run this to verify your API keys are working
"""

import os
import sys
sys.path.append('python-backend')

from app.llm_agent import get_llm_agent

def test_llm():
    print("Testing LLM Integration...")
    print("=" * 50)
    
    # Test user context
    test_user = {
        "full_name": "Test User",
        "role": "student", 
        "sector": "technology",
        "skills": ["Python", "JavaScript"],
        "interests": ["AI", "Startups"],
        "looking_for": ["job_opportunities", "mentorship"]
    }
    
    # Get LLM agent
    llm = get_llm_agent()
    
    print(f"LLM Provider: {llm.provider or 'Fallback (No API key)'}")
    print()
    
    # Test queries
    test_queries = [
        "How can I improve my career prospects?",
        "What skills should I focus on for tech jobs?", 
        "Give me networking advice"
    ]
    
    for i, query in enumerate(test_queries, 1):
        print(f"Test {i}: {query}")
        print("-" * 30)
        
        try:
            response = llm.chat(query, test_user)
            print(f"Response: {response[:200]}...")
            print()
        except Exception as e:
            print(f"Error: {e}")
            print()
    
    print("=" * 50)
    if llm.provider:
        print(f"SUCCESS! {llm.provider.upper()} is working!")
    else:
        print("Using fallback responses. Add API key to .env for real AI!")
    print()

if __name__ == "__main__":
    test_llm()