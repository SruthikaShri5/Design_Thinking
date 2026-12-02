# 🤖 LLM Integration Guide

RootsReconnect now supports **real AI chat** powered by leading LLM providers!

## 🚀 Quick Setup

### 1. Install Dependencies
```bash
# Run the setup script
setup-llm.bat

# OR manually install
cd python-backend
pip install google-generativeai openai anthropic
```

### 2. Get API Keys

#### 🔥 Google Gemini (FREE - Recommended)
1. Visit: https://makersuite.google.com/app/apikey
2. Sign in with Google account
3. Click "Create API Key"
4. Copy the key

#### 💰 OpenAI GPT-4 (Paid)
1. Visit: https://platform.openai.com/api-keys
2. Sign up and add payment method
3. Create API key
4. Copy the key

#### 🤖 Anthropic Claude (Paid)
1. Visit: https://console.anthropic.com/
2. Sign up and add payment method  
3. Create API key
4. Copy the key

### 3. Configure Environment
Add your API key(s) to `python-backend/.env`:

```env
# Add at least one of these:
GEMINI_API_KEY=your_gemini_key_here
OPENAI_API_KEY=your_openai_key_here
ANTHROPIC_API_KEY=your_anthropic_key_here
```

### 4. Test Integration
```bash
# Test your setup
python test-llm.py
```

### 5. Restart Backend
```bash
cd python-backend
python -m uvicorn app.main:app --reload --port 8000
```

## 🎯 How It Works

### Provider Priority
1. **Gemini** (free) - Used first if available
2. **OpenAI** (paid) - Fallback if Gemini fails
3. **Anthropic** (paid) - Final fallback
4. **Smart Fallback** - Rule-based responses if no API keys

### AI Features
- **Context-Aware**: Uses your profile, skills, and goals
- **Career-Focused**: Specialized for alumni networking
- **Actionable**: Provides specific next steps
- **Personalized**: Tailored to your sector and role

### Example Conversations

**User:** "How can I improve my job search?"

**AI Response:**
```
🎯 Based on your profile in technology with Python and JavaScript skills:

1. **Optimize Your Profile** - Add cloud computing and system design skills
2. **Strategic Applications** - Target companies using your tech stack  
3. **Network Leverage** - Connect with 5 alumni at target companies
4. **Skill Gaps** - Consider learning React or AWS for better matches

Your current skills match 73% of available tech roles. Focus on the gaps above to reach 85%+.
```

## 🔧 Advanced Configuration

### Custom Prompts
The AI uses context-aware prompts that include:
- Your profile information
- Career goals and interests
- Current sector and role
- Skills and experience level

### Fallback Behavior
If no API keys are configured, the system provides:
- Smart rule-based responses
- Career-specific advice
- Actionable recommendations
- Links to relevant app features

## 🐛 Troubleshooting

### Common Issues

**"No LLM configured"**
- Add at least one API key to `.env`
- Restart the backend server

**"API key invalid"**
- Check your API key is correct
- Verify account has credits (for paid APIs)
- Try regenerating the key

**"Rate limit exceeded"**
- Wait a few minutes and try again
- Consider upgrading your API plan

### Testing Commands
```bash
# Test LLM integration
python test-llm.py

# Check backend logs
cd python-backend
python -m uvicorn app.main:app --reload --port 8000

# Test API endpoint directly
curl -X POST http://localhost:8000/api/agent/chat \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"message": "Help me with my career"}'
```

## 💡 Tips

1. **Start Free**: Use Gemini API key first (free tier)
2. **Monitor Usage**: Check API usage in provider dashboards
3. **Backup Keys**: Configure multiple providers for reliability
4. **Test Regularly**: Run `test-llm.py` after changes

## 🔒 Security

- API keys are stored in `.env` (not committed to git)
- Keys are loaded at runtime only
- No keys are logged or exposed in responses
- Use environment variables in production

## 📊 Cost Estimates

### Google Gemini
- **Free Tier**: 60 requests/minute
- **Cost**: $0 for most usage

### OpenAI GPT-4
- **Cost**: ~$0.03 per 1K tokens
- **Estimate**: ~$0.01 per chat message

### Anthropic Claude
- **Cost**: ~$0.015 per 1K tokens  
- **Estimate**: ~$0.005 per chat message

---

🎉 **You're all set!** Your AI chat is now powered by real LLMs for intelligent career advice.