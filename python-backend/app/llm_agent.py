"""
LLM Integration for RootsReconnect
Supports: Google Gemini (Free), OpenAI GPT-4, Anthropic Claude
"""

import os
from typing import Dict, Optional

# Try to import LLM libraries
try:
    import google.generativeai as genai
    GEMINI_AVAILABLE = True
except ImportError:
    GEMINI_AVAILABLE = False

try:
    from openai import OpenAI
    OPENAI_AVAILABLE = True
except ImportError:
    OPENAI_AVAILABLE = False

try:
    from anthropic import Anthropic
    ANTHROPIC_AVAILABLE = True
except ImportError:
    ANTHROPIC_AVAILABLE = False


class LLMAgent:
    """Intelligent LLM-powered career advisor"""
    
    def __init__(self):
        self.provider = None
        self.client = None
        self._initialize()
    
    def _initialize(self):
        """Initialize the best available LLM provider"""
        
        # Try Gemini first (free)
        gemini_key = os.getenv("GEMINI_API_KEY")
        if GEMINI_AVAILABLE and gemini_key:
            try:
                genai.configure(api_key=gemini_key)
                self.client = genai.GenerativeModel('gemini-2.5-flash')
                self.provider = "gemini"
                print("Using Google Gemini")
                return
            except Exception as e:
                print(f"Gemini init failed: {e}")
        
        # Try OpenAI
        openai_key = os.getenv("OPENAI_API_KEY")
        if OPENAI_AVAILABLE and openai_key:
            try:
                self.client = OpenAI(api_key=openai_key)
                self.provider = "openai"
                print("Using OpenAI GPT-4")
                return
            except Exception as e:
                print(f"OpenAI init failed: {e}")
        
        # Try Anthropic
        anthropic_key = os.getenv("ANTHROPIC_API_KEY")
        if ANTHROPIC_AVAILABLE and anthropic_key:
            try:
                self.client = Anthropic(api_key=anthropic_key)
                self.provider = "anthropic"
                print("Using Anthropic Claude")
                return
            except Exception as e:
                print(f"Anthropic init failed: {e}")
        
        print("No LLM configured - using fallback responses")
    
    def chat(self, message: str, user_context: Dict) -> str:
        """Send message to LLM and get intelligent response"""
        
        if not self.client:
            return self._fallback_response(message)
        
        # Build context-aware prompt
        prompt = self._build_prompt(message, user_context)
        
        try:
            if self.provider == "gemini":
                response = self.client.generate_content(prompt)
                return response.text
            
            elif self.provider == "openai":
                response = self.client.chat.completions.create(
                    model="gpt-4",
                    messages=[
                        {"role": "system", "content": self._get_system_prompt()},
                        {"role": "user", "content": prompt}
                    ],
                    max_tokens=500,
                    temperature=0.7
                )
                return response.choices[0].message.content
            
            elif self.provider == "anthropic":
                response = self.client.messages.create(
                    model="claude-3-sonnet-20240229",
                    max_tokens=500,
                    messages=[{"role": "user", "content": prompt}]
                )
                return response.content[0].text
            
        except Exception as e:
            print(f"LLM error: {e}")
            return self._fallback_response(message)
        
        return self._fallback_response(message)
    
    def _build_prompt(self, message: str, user: Dict) -> str:
        """Build context-aware prompt"""
        return f"""You are Augment, an AI Career Agent for RootsReconnect alumni network.

User Profile:
- Name: {user.get('full_name', 'User')}
- Role: {user.get('role', 'student')}
- Sector: {user.get('sector', 'technology')}
- Skills: {', '.join(user.get('skills', [])[:5])}
- Interests: {', '.join(user.get('interests', [])[:3])}
- Looking for: {', '.join(user.get('looking_for', []))}

User Question: {message}

Answer the user's specific question directly and concisely. Provide actionable advice tailored to their profile. Keep response under 150 words."""
    
    def _get_system_prompt(self) -> str:
        """System prompt for OpenAI"""
        return """You are Augment, an AI Career Agent for RootsReconnect. Answer user questions directly and specifically. Provide actionable advice based on their profile. Be concise and helpful."""
    
    def _fallback_response(self, message: str) -> str:
        """Fallback when no LLM available"""
        msg_lower = message.lower()
        
        if any(kw in msg_lower for kw in ['how are you', 'hello', 'hi', 'hey']):
            return """Hi there! I'm doing great and ready to help with your career! 

I'm an AI career advisor powered by advanced language models. I can help you with:

- Career planning and advice
- Job search strategies  
- Skill development recommendations
- Networking guidance
- Resume and interview tips

What would you like to know about your career journey?"""
        
        elif any(kw in msg_lower for kw in ['job', 'work', 'career', 'position']):
            return """Job Search Tips:

1. Optimize your profile - Add relevant skills and experience
2. Network actively - Connect with alumni in your target companies
3. Apply strategically - Focus on roles matching 70%+ of your skills
4. Get referrals - Alumni referrals increase interview chances by 5x

Check the Jobs section for AI-matched opportunities!"""
        
        elif any(kw in msg_lower for kw in ['network', 'connect', 'mentor']):
            return """Networking Strategy:

1. Start with alumni - Same sector, 3-10 years ahead
2. Personalize outreach - Mention shared interests/experiences
3. Offer value - Don't just ask, share insights too
4. Follow up - Build relationships over time

Use the Network tab to find strategic connections!"""
        
        elif any(kw in msg_lower for kw in ['skill', 'learn', 'improve']):
            return """Skill Development:

1. Identify gaps - Compare your skills with target roles
2. Learn strategically - Focus on high-demand skills
3. Build projects - Practical experience beats theory
4. Get certified - Validate your expertise

Check your profile insights for personalized recommendations!"""
        
        else:
            return """I'm here to help with your career!

I can assist with:
- Jobs: Find matching opportunities
- Networking: Strategic connections
- Skills: Development roadmap
- Planning: Career strategy
- Insights: Market analysis

What would you like to explore?"""


# Singleton instance
_llm_agent = None

def get_llm_agent() -> LLMAgent:
    """Get or create LLM agent instance"""
    global _llm_agent
    if _llm_agent is None:
        _llm_agent = LLMAgent()
    return _llm_agent
