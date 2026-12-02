from fastapi import FastAPI, HTTPException, Depends, status
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from pydantic import BaseModel
from typing import List, Optional
import hashlib
from jose import jwt
from datetime import datetime, timedelta
import os
import json
from fastapi.middleware.cors import CORSMiddleware
from app.database import db

app = FastAPI(title="RootsReconnect API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

security = HTTPBearer()
SECRET_KEY = os.getenv("SECRET_KEY", "your-secret-key-min-32-chars-long-for-security")

# Models
class UserRegister(BaseModel):
    email: str
    password: str
    full_name: str
    role: str = "student"
    sector: str
    graduation_year: int
    skills: List[str]
    interests: List[str]
    looking_for: List[str]
    company: Optional[str] = ""
    position: Optional[str] = ""

class UserLogin(BaseModel):
    username: str
    password: str

class EventCreate(BaseModel):
    title: str
    date: str
    time: str
    type: str
    location: str
    max_attendees: int
    description: str
    tags: List[str]

class JobCreate(BaseModel):
    title: str
    company: str
    location: str
    type: str
    salary: str
    remote: bool
    description: str
    skills: List[str]

def create_token(email: str):
    payload = {"sub": email, "exp": datetime.utcnow() + timedelta(hours=24)}
    return jwt.encode(payload, SECRET_KEY, algorithm="HS256")

def get_current_user(credentials: HTTPAuthorizationCredentials = Depends(security)):
    try:
        payload = jwt.decode(credentials.credentials, SECRET_KEY, algorithms=["HS256"])
        email = payload.get("sub")
        
        conn = db.get_connection()
        c = conn.cursor()
        c.execute("SELECT * FROM users WHERE email = ?", (email,))
        row = c.fetchone()
        conn.close()
        
        if not row:
            raise HTTPException(status_code=401, detail="Invalid token")
        return db.dict_from_row(row)
    except:
        raise HTTPException(status_code=401, detail="Invalid token")

def require_role(allowed_roles: List[str]):
    def role_checker(current_user = Depends(get_current_user)):
        if current_user["role"] not in allowed_roles:
            raise HTTPException(status_code=403, detail="Insufficient permissions")
        return current_user
    return role_checker

# Auth Endpoints
@app.post("/api/auth/register")
async def register(user: UserRegister):
    conn = db.get_connection()
    c = conn.cursor()
    
    c.execute("SELECT email FROM users WHERE email = ?", (user.email,))
    if c.fetchone():
        conn.close()
        raise HTTPException(status_code=400, detail="Email already registered")
    
    hashed_password = hashlib.sha256(user.password.encode()).hexdigest()
    
    c.execute('''INSERT INTO users VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?)''',
              (user.email, hashed_password, user.full_name, user.role, user.sector,
               user.graduation_year, json.dumps(user.skills), json.dumps(user.interests),
               json.dumps(user.looking_for), user.company or "", user.position or "",
               datetime.utcnow().isoformat(), 0, 0))
    
    conn.commit()
    conn.close()
    return {"message": "User registered successfully", "role": user.role}

@app.post("/api/auth/login")
async def login(user: UserLogin):
    conn = db.get_connection()
    c = conn.cursor()
    
    c.execute("SELECT * FROM users WHERE email = ?", (user.username,))
    row = c.fetchone()
    conn.close()
    
    if not row:
        raise HTTPException(status_code=401, detail="Invalid credentials")
    
    stored_user = db.dict_from_row(row)
    hashed_input = hashlib.sha256(user.password.encode()).hexdigest()
    
    if hashed_input != stored_user["password"]:
        raise HTTPException(status_code=401, detail="Invalid credentials")
    
    token = create_token(user.username)
    return {
        "access_token": token,
        "token_type": "bearer",
        "role": stored_user["role"],
        "user": {k: v for k, v in stored_user.items() if k != "password"}
    }

@app.get("/api/users/me")
async def get_profile(current_user = Depends(get_current_user)):
    return {k: v for k, v in current_user.items() if k != "password"}

@app.put("/api/users/me")
async def update_profile(updates: dict, current_user = Depends(get_current_user)):
    conn = db.get_connection()
    c = conn.cursor()
    
    for key, value in updates.items():
        if key not in ["password", "email", "role"]:
            if isinstance(value, list):
                value = json.dumps(value)
            c.execute(f"UPDATE users SET {key} = ? WHERE email = ?", (value, current_user["email"]))
    
    conn.commit()
    conn.close()
    return {"message": "Profile updated"}

# Matching Endpoints
@app.get("/api/matching/suggestions")
async def get_suggestions(mode: str = "semantic", current_user = Depends(get_current_user)):
    conn = db.get_connection()
    c = conn.cursor()
    
    c.execute("SELECT * FROM users WHERE email != ? AND role != 'admin'", (current_user["email"],))
    rows = c.fetchall()
    conn.close()
    
    matches = []
    current_skills = set(current_user.get("skills", []))
    current_interests = set(current_user.get("interests", []))
    current_sector = current_user.get("sector", "")
    current_grad_year = current_user.get("graduation_year", 2020)
    
    for row in rows:
        user_data = db.dict_from_row(row)
        user_skills = set(user_data.get("skills", []))
        user_interests = set(user_data.get("interests", []))
        
        # AI Matching Algorithm
        skill_overlap = len(current_skills.intersection(user_skills))
        interest_overlap = len(current_interests.intersection(user_interests))
        sector_match = 15 if user_data["sector"] == current_sector else 0
        year_diff = abs(current_grad_year - user_data["graduation_year"])
        experience_factor = 10 if 2 <= year_diff <= 5 else 5
        
        # Semantic scoring
        if mode == "semantic":
            compatibility_score = min(98, (
                skill_overlap * 12 + 
                interest_overlap * 10 + 
                sector_match + 
                experience_factor + 
                45
            ))
        else:  # collaborative
            compatibility_score = min(98, (
                skill_overlap * 15 + 
                interest_overlap * 8 + 
                sector_match + 
                50
            ))
        
        if compatibility_score > 50:
            reasons = []
            if skill_overlap > 0:
                common_skills = list(user_skills.intersection(current_skills))[:2]
                reasons.append(f"Shares {skill_overlap} skills: {', '.join(common_skills)}")
            if interest_overlap > 0:
                common_interests = list(user_interests.intersection(current_interests))[:2]
                reasons.append(f"Common interests: {', '.join(common_interests)}")
            if user_data["sector"] == current_sector:
                reasons.append(f"Both work in {user_data['sector']}")
            if 2 <= year_diff <= 5:
                reasons.append(f"Great mentorship potential ({year_diff} years difference)")
            if user_data.get("company"):
                reasons.append(f"Works at {user_data['company']}")
            
            matches.append({
                "user_id": user_data["email"],
                "full_name": user_data["full_name"],
                "sector": user_data["sector"],
                "graduation_year": user_data["graduation_year"],
                "skills": user_data.get("skills", []),
                "company": user_data.get("company", ""),
                "position": user_data.get("position", ""),
                "compatibility_score": compatibility_score,
                "reasons": reasons[:3]
            })
    
    matches.sort(key=lambda x: x["compatibility_score"], reverse=True)
    return {"matches": matches[:20]}

@app.get("/api/matching/insights")
async def get_insights(current_user = Depends(get_current_user)):
    career_stages = {
        "student": "Early Career - Learning Phase",
        "alumni": "Professional - Growth Phase"
    }
    
    return {
        "career_stage": career_stages.get(current_user["role"], "Professional"),
        "networking_potential": 8.5,
        "skill_gaps": ["Leadership", "Public Speaking", "Advanced Analytics"],
        "growth_opportunities": ["Mentorship Programs", "Industry Certifications", "Conference Speaking"]
    }

# AI Agent Endpoint
agent_instance = None
augment_instance = None

@app.post("/api/agent/chat")
async def agent_chat(message: dict, current_user = Depends(get_current_user)):
    global agent_instance, augment_instance
    
    query = message.get("message", "")
    user_context = current_user
    
    # Try LLM first
    try:
        from app.llm_agent import get_llm_agent
        llm = get_llm_agent()
        response = llm.chat(query, user_context)
        return {"response": response, "powered_by": llm.provider or "fallback"}
    except Exception as e:
        print(f"LLM error: {e}")
    
    # Fallback to Augment Agent
    if not augment_instance:
        from app.ai_agent import create_augment_agent
        augment_instance = create_augment_agent(db)
    
    result = augment_instance.process(query, user_context)
    return result

@app.get("/api/agent/actions")
async def get_agent_actions(action: str, current_user = Depends(get_current_user)):
    """Direct endpoint for specific augment actions"""
    from app.ai_agent import AugmentAgent
    
    agent = AugmentAgent(db)
    
    if action == "profile":
        return agent.augment_profile(current_user)
    elif action == "jobs":
        return agent.augment_job_search(current_user)
    elif action == "network":
        return agent.augment_network(current_user)
    elif action == "events":
        return agent.augment_events(current_user)
    elif action == "plan":
        return agent.augment_career_plan(current_user)
    elif action == "insights":
        return agent.augment_insights(current_user)
    else:
        return {"error": "Unknown action. Try: profile, jobs, network, events, plan, or insights"}

# Events Endpoints
@app.get("/api/events")
async def get_events(current_user = Depends(get_current_user)):
    conn = db.get_connection()
    c = conn.cursor()
    c.execute("SELECT * FROM events ORDER BY date DESC")
    rows = c.fetchall()
    conn.close()
    
    events = [db.dict_from_row(row) for row in rows]
    return {"events": events}

@app.post("/api/events")
async def create_event(event: EventCreate, current_user = Depends(require_role(["admin", "alumni"]))):
    conn = db.get_connection()
    c = conn.cursor()
    
    c.execute('''INSERT INTO events (title,date,time,type,location,max_attendees,description,
                 tags,host,created_by,created_at) VALUES (?,?,?,?,?,?,?,?,?,?,?)''',
              (event.title, event.date, event.time, event.type, event.location,
               event.max_attendees, event.description, json.dumps(event.tags),
               current_user["full_name"], current_user["email"], datetime.utcnow().isoformat()))
    
    event_id = c.lastrowid
    conn.commit()
    conn.close()
    
    return {"message": "Event created", "id": event_id}

# Jobs Endpoints
@app.get("/api/jobs")
async def get_jobs(current_user = Depends(get_current_user)):
    conn = db.get_connection()
    c = conn.cursor()
    c.execute("SELECT * FROM jobs WHERE status = 'active' ORDER BY posted DESC")
    rows = c.fetchall()
    conn.close()
    
    jobs = [db.dict_from_row(row) for row in rows]
    user_skills = set(current_user.get("skills", []))
    
    for job in jobs:
        job_skills = set(job.get("skills", []))
        overlap = len(user_skills.intersection(job_skills))
        job["match_score"] = min(95, max(60, overlap * 20 + 50))
    
    return {"jobs": sorted(jobs, key=lambda x: x.get("match_score", 0), reverse=True)}

@app.post("/api/jobs")
async def create_job(job: JobCreate, current_user = Depends(require_role(["admin", "alumni"]))):
    conn = db.get_connection()
    c = conn.cursor()
    
    c.execute('''INSERT INTO jobs (title,company,location,type,salary,remote,description,
                 skills,posted_by,posted) VALUES (?,?,?,?,?,?,?,?,?,?)''',
              (job.title, job.company, job.location, job.type, job.salary, int(job.remote),
               job.description, json.dumps(job.skills), current_user["email"],
               datetime.utcnow().strftime("%Y-%m-%d")))
    
    job_id = c.lastrowid
    conn.commit()
    conn.close()
    
    return {"message": "Job posted", "id": job_id}

# Connections
@app.post("/api/connections/request")
async def send_connection(data: dict, current_user = Depends(get_current_user)):
    target_id = data.get("target_user_id")
    
    conn = db.get_connection()
    c = conn.cursor()
    
    c.execute("SELECT email FROM users WHERE email = ?", (target_id,))
    if not c.fetchone():
        conn.close()
        raise HTTPException(status_code=404, detail="User not found")
    
    c.execute('''INSERT INTO connections (from_user,to_user,status,created_at) VALUES (?,?,?,?)''',
              (current_user["email"], target_id, "pending", datetime.utcnow().isoformat()))
    
    conn.commit()
    conn.close()
    return {"message": "Connection request sent"}

@app.get("/api/connections/pending")
async def get_pending(current_user = Depends(get_current_user)):
    conn = db.get_connection()
    c = conn.cursor()
    c.execute("SELECT * FROM connections WHERE to_user = ? AND status = 'pending'",
              (current_user["email"],))
    rows = c.fetchall()
    conn.close()
    
    pending = [dict(row) for row in rows]
    return {"pending": pending}

# Analytics
@app.get("/api/analytics/dashboard")
async def get_analytics(range: str = "30d", current_user = Depends(get_current_user)):
    conn = db.get_connection()
    c = conn.cursor()
    
    if current_user["role"] == "admin":
        c.execute("SELECT COUNT(*) FROM users")
        total_users = c.fetchone()[0]
        
        c.execute("SELECT COUNT(*) FROM users WHERE role = 'alumni'")
        total_alumni = c.fetchone()[0]
        
        c.execute("SELECT COUNT(*) FROM users WHERE role = 'student'")
        total_students = c.fetchone()[0]
        
        c.execute("SELECT COUNT(*) FROM connections")
        total_connections = c.fetchone()[0]
        
        c.execute("SELECT COUNT(*) FROM events")
        total_events = c.fetchone()[0]
        
        c.execute("SELECT COUNT(*) FROM jobs")
        total_jobs = c.fetchone()[0]
        
        c.execute("SELECT sector, COUNT(*) as count FROM users GROUP BY sector")
        sector_rows = c.fetchall()
        
        conn.close()
        
        return {
            "total_users": total_users,
            "total_alumni": total_alumni,
            "total_students": total_students,
            "total_connections": total_connections,
            "total_events": total_events,
            "total_jobs": total_jobs,
            "sector_distribution": [{"sector": row[0], "count": row[1]} for row in sector_rows]
        }
    else:
        conn.close()
        return {
            "total_connections": current_user.get("connections_count", 0),
            "profile_views": current_user.get("profile_views", 0),
            "network_score": 8.7,
            "sector_distribution": []
        }

# Mentorship Endpoints
@app.get("/api/mentorship/matches")
async def get_mentorship_matches(current_user = Depends(get_current_user)):
    conn = db.get_connection()
    c = conn.cursor()
    
    if current_user["role"] == "student":
        c.execute("SELECT * FROM users WHERE role = 'alumni' AND email != ?", (current_user["email"],))
    else:
        c.execute("SELECT * FROM users WHERE role = 'student' AND email != ?", (current_user["email"],))
    
    rows = c.fetchall()
    conn.close()
    
    matches = []
    current_skills = set(current_user.get("skills", []))
    current_interests = set(current_user.get("interests", []))
    
    for row in rows:
        user = db.dict_from_row(row)
        user_skills = set(user.get("skills", []))
        user_interests = set(user.get("interests", []))
        
        skill_match = len(current_skills.intersection(user_skills))
        interest_match = len(current_interests.intersection(user_interests))
        
        match_score = min(95, skill_match * 12 + interest_match * 8 + 55)
        
        if match_score > 65:
            matches.append({
                "id": user["email"],
                "name": user["full_name"],
                "role": user["role"],
                "sector": user["sector"],
                "company": user.get("company", ""),
                "position": user.get("position", ""),
                "skills": user.get("skills", []),
                "interests": user.get("interests", []),
                "match_score": match_score,
                "experience_years": datetime.now().year - user["graduation_year"],
                "success_rate": 92
            })
    
    matches.sort(key=lambda x: x["match_score"], reverse=True)
    return {"matches": matches[:15]}

@app.post("/api/mentorship/request")
async def send_mentorship_request(data: dict, current_user = Depends(get_current_user)):
    mentor_id = data.get("mentor_id")
    message = data.get("message", "")
    
    conn = db.get_connection()
    c = conn.cursor()
    c.execute('''INSERT INTO connections (from_user,to_user,status,created_at) VALUES (?,?,?,?)''',
              (current_user["email"], mentor_id, "pending", datetime.utcnow().isoformat()))
    conn.commit()
    conn.close()
    
    return {"message": "Mentorship request sent"}

# Admin Endpoints
@app.get("/api/admin/users")
async def get_all_users(current_user = Depends(require_role(["admin"]))):
    conn = db.get_connection()
    c = conn.cursor()
    c.execute("SELECT * FROM users")
    rows = c.fetchall()
    conn.close()
    
    users = [{k: v for k, v in db.dict_from_row(row).items() if k != "password"} for row in rows]
    return {"users": users}

@app.delete("/api/admin/users/{email}")
async def delete_user(email: str, current_user = Depends(require_role(["admin"]))):
    conn = db.get_connection()
    c = conn.cursor()
    c.execute("DELETE FROM users WHERE email = ?", (email,))
    conn.commit()
    conn.close()
    return {"message": "User deleted"}

@app.put("/api/admin/users/{email}")
async def update_user(email: str, updates: dict, current_user = Depends(require_role(["admin"]))):
    conn = db.get_connection()
    c = conn.cursor()
    
    for key, value in updates.items():
        if key not in ["password", "email"]:
            if isinstance(value, list):
                value = json.dumps(value)
            c.execute(f"UPDATE users SET {key} = ? WHERE email = ?", (value, email))
    
    conn.commit()
    conn.close()
    return {"message": "User updated"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
