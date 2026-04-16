from fastapi import FastAPI, Depends, HTTPException, status, Body
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from typing import List
import uvicorn
from google.oauth2 import id_token
from google.auth.transport import requests as google_requests

import models, schemas, auth, database

# Create tables
models.Base.metadata.create_all(bind=database.engine)

app = FastAPI(title="Ona Tili Academy API")

# CORS
origins = [
    "http://localhost:5500",
    "http://127.0.0.1:5500",
    "http://localhost:8080",
    "http://127.0.0.1:8080",
    "http://localhost",
    "http://127.0.0.1",
]

app.add_middleware(
    CORSMiddleware,
    allow_origin_regex="https?://.*",
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# --- Auth Endpoints ---

@app.post("/auth/register", response_model=schemas.Token)
def register(user: schemas.UserCreate, db: Session = Depends(database.get_db)):
    db_user = db.query(models.User).filter(models.User.phone == user.phone).first()
    if db_user:
        raise HTTPException(status_code=400, detail="Phone already registered")
    
    hashed_password = auth.get_password_hash(user.password)
    new_user = models.User(
        name=user.name,
        phone=user.phone,
        hashed_password=hashed_password
    )
    db.add(new_user)
    db.commit()
    db.refresh(new_user)
    
    access_token = auth.create_access_token(data={"sub": new_user.phone})
    return {"access_token": access_token, "token_type": "bearer"}

@app.post("/auth/login", response_model=schemas.Token)
def login(form_data: schemas.UserLogin, db: Session = Depends(database.get_db)):
    user = db.query(models.User).filter(models.User.phone == form_data.phone).first()
    if not user or not auth.verify_password(form_data.password, user.hashed_password):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect phone or password",
            headers={"WWW-Authenticate": "Bearer"},
        )
    
    access_token = auth.create_access_token(data={"sub": user.phone})
    return {"access_token": access_token, "token_type": "bearer"}

@app.get("/users/me", response_model=schemas.User)
def read_users_me(current_user: models.User = Depends(auth.get_current_user)):
    return current_user

@app.post("/auth/verify-admin-code")
def verify_admin_code(data: schemas.AdminVerify, current_user: models.User = Depends(auth.get_current_user), db: Session = Depends(database.get_db)):
    if data.code == auth.ADMIN_SECRET_CODE:
        current_user.is_admin = True
        db.commit()
        return {"message": "Admin status granted", "is_admin": True}
    else:
        raise HTTPException(status_code=400, detail="Invalid admin code")

# --- Course Endpoints ---

@app.get("/courses", response_model=List[schemas.Course])
def get_courses(db: Session = Depends(database.get_db)):
    return db.query(models.Course).all()

@app.get("/courses/{course_id}", response_model=schemas.Course)
def get_course(course_id: int, db: Session = Depends(database.get_db)):
    course = db.query(models.Course).filter(models.Course.id == course_id).first()
    if not course:
        raise HTTPException(status_code=404, detail="Course not found")
    return course

# --- Resource Endpoints ---

@app.get("/resources", response_model=List[schemas.Resource])
def get_resources(db: Session = Depends(database.get_db)):
    return db.query(models.Resource).all()

# --- Quiz Endpoints ---

@app.get("/quizzes", response_model=List[schemas.Quiz])
def get_quizzes(topic: str = None, db: Session = Depends(database.get_db)):
    query = db.query(models.Quiz)
    if topic and topic != 'all':
        query = query.filter(models.Quiz.topic == topic)
    return query.all()

# --- Admin CRUD Endpoints ---

def admin_required(user: models.User = Depends(auth.get_current_user)):
    if not user.is_admin:
        raise HTTPException(status_code=403, detail="Admin access required")
    return user

@app.get("/admin/users", response_model=List[schemas.User])
def get_users(admin: models.User = Depends(admin_required), db: Session = Depends(database.get_db)):
    return db.query(models.User).all()

# Courses CRUD
@app.post("/admin/courses", response_model=schemas.Course)
def create_course(course: schemas.CourseCreate, admin: models.User = Depends(admin_required), db: Session = Depends(database.get_db)):
    new_course = models.Course(**course.dict())
    db.add(new_course)
    db.commit()
    db.refresh(new_course)
    return new_course

@app.delete("/admin/courses/{course_id}")
def delete_course(course_id: int, admin: models.User = Depends(admin_required), db: Session = Depends(database.get_db)):
    course = db.query(models.Course).filter(models.Course.id == course_id).first()
    if not course: raise HTTPException(404, "Course not found")
    db.delete(course)
    db.commit()
    return {"message": "Success"}

# Lessons CRUD
@app.post("/admin/lessons", response_model=schemas.Lesson)
def create_lesson(lesson: schemas.LessonCreate, admin: models.User = Depends(admin_required), db: Session = Depends(database.get_db)):
    new_lesson = models.Lesson(**lesson.dict())
    db.add(new_lesson)
    db.commit()
    db.refresh(new_lesson)
    return new_lesson

# Resources CRUD
@app.post("/admin/resources", response_model=schemas.Resource)
def create_resource(res: schemas.ResourceCreate, admin: models.User = Depends(admin_required), db: Session = Depends(database.get_db)):
    new_res = models.Resource(**res.dict())
    db.add(new_res)
    db.commit()
    db.refresh(new_res)
    return new_res

@app.delete("/admin/resources/{res_id}")
def delete_resource(res_id: int, admin: models.User = Depends(admin_required), db: Session = Depends(database.get_db)):
    res = db.query(models.Resource).filter(models.Resource.id == res_id).first()
    if not res: raise HTTPException(404, "Resource not found")
    db.delete(res)
    db.commit()
    return {"message": "Success"}

# --- Admin Initial Setup (Demo Data) ---

@app.post("/admin/setup")
def setup_demo_data(db: Session = Depends(database.get_db)):
    # Clear existing data except users
    db.query(models.Lesson).delete()
    db.query(models.Course).delete()
    db.query(models.Quiz).delete()
    db.query(models.Resource).delete()
    
    # Add Courses
    courses = [
        models.Course(id=1, title="Grammatika asoslari", category="grammar", emoji="📖", is_premium=False, description="O'zbek tili grammatikasining barcha asosiy qoidalari."),
        models.Course(id=2, title="O'zbek adabiyoti", category="literature", emoji="📕", is_premium=False, description="Mumtoz va zamonaviy adabiyot tahlili."),
        models.Course(id=4, title="Imlo qoidalari", category="grammar", emoji="✏️", is_premium=True, description="To'g'ri yozish qoidalari."),
    ]
    for c in courses: db.add(c)
    db.commit()

    # Add Lessons
    lessons = [
        models.Lesson(course_id=1, title="Ot so'z turkumi", duration="12:30", order=1, content_text="Ot — narsa-buyum nomini bildiradi."),
        models.Lesson(course_id=1, title="Sifat so'z turkumi", duration="15:20", order=2, content_text="Sifat — narsa-buyum belgisini bildiradi."),
    ]
    for l in lessons: db.add(l)
    
    # Add Resources
    resources = [
        models.Resource(title="Grammatika asoslari (PDF)", size="2.4 MB", emoji="📕", url="#"),
        models.Resource(title="O'zbek tili lug'ati", size="5.1 MB", emoji="📙", url="#")
    ]
    for r in resources: db.add(r)
    
    # Add Quizzes
    quizzes = [
        models.Quiz(topic="grammar", question="Qaysi so'z turkumi narsa-buyumning belgisini bildiradi?", 
                    option_a="Ot", option_b="Sifat", option_c="Fe'l", option_d="Ravish", 
                    correct_option=1, explanation="Sifat belgi bildiradi.")
    ]
    for q in quizzes: db.add(q)
    
    # Set at least one user as admin (e.g. the first one)
    first_user = db.query(models.User).first()
    if first_user:
        first_user.is_admin = True
    
    db.commit()
    return {"message": "Demo data initialized and first user set as admin"}

@app.post("/auth/google")
async def google_login(data: dict = Body(...), db: Session = Depends(database.get_db)):
    token = data.get("token")
    if not token:
        raise HTTPException(status_code=400, detail="Token missing")
    
    try:
        import os
        CLIENT_ID = os.getenv("GOOGLE_CLIENT_ID", "YOUR_GOOGLE_CLIENT_ID.apps.googleusercontent.com")
        
        # --- PRESENTATION BYPASS ---
        if token == "PRESENTATION_TOKEN":
            email = "komilovhusayn33@gmail.com"
            name = "Husayn Komilov"
            print(f"Presentation Mode: Logging in as {name}")
        else:
            idinfo = id_token.verify_oauth2_token(token, google_requests.Request(), CLIENT_ID)
            email = idinfo['email']
            name = idinfo.get('name', email.split('@')[0])
        
        # Check if user exists by email
        user = db.query(models.User).filter(models.User.email == email).first()
        if not user:
            # Create new user
            user = models.User(
                email=email,
                name=name,
                phone=email, # Use email as phone/unique identifier for now
                hashed_password="google_auth_placeholder",
                is_admin=True # Give admin rights to presentation user for testing
            )
            db.add(user)
            db.commit()
            db.refresh(user)
            
        access_token = auth.create_access_token(data={"sub": user.phone})
        return {
            "access_token": access_token,
            "token_type": "bearer",
            "user": {
                "id": user.id,
                "name": user.name,
                "phone": user.phone,
                "email": user.email,
                "is_admin": user.is_admin,
                "is_premium": user.is_premium
            }
        }
    except Exception as e:
        print(f"Google Auth Error: {e}")
        raise HTTPException(status_code=401, detail="Invalid Google token")

if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
