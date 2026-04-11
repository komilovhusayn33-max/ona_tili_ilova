from fastapi import FastAPI, Depends, HTTPException, status, Body
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from typing import List
import uvicorn

from . import models, schemas, auth, database

# Create tables
models.Base.metadata.create_all(bind=database.engine)

app = FastAPI(title="Ona Tili Academy API")

# CORS
origins = [
    "http://localhost:8080",
    "http://127.0.0.1:8080",
    "http://localhost",
    "http://127.0.0.1",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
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
def login(form_data: schemas.UserCreate, db: Session = Depends(database.get_db)):
    # Note: schemas.UserCreate is used here just to reuse phone/password fields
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

# --- Quiz Endpoints ---

@app.get("/quizzes", response_model=List[schemas.Quiz])
def get_quizzes(topic: str = None, db: Session = Depends(database.get_db)):
    query = db.query(models.Quiz)
    if topic and topic != 'all':
        query = query.filter(models.Quiz.topic == topic)
    return query.all()

# --- Admin Initial Setup (Demo Data) ---

@app.post("/admin/setup")
def setup_demo_data(db: Session = Depends(database.get_db)):
    # Clear existing data
    db.query(models.Lesson).delete()
    db.query(models.Course).delete()
    db.query(models.Quiz).delete()
    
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
    
    # Add Quizzes
    quizzes = [
        models.Quiz(topic="grammar", question="Qaysi so'z turkumi narsa-buyumning belgisini bildiradi?", 
                    option_a="Ot", option_b="Sifat", option_c="Fe'l", option_d="Ravish", 
                    correct_option=1, explanation="Sifat belgi bildiradi.")
    ]
    for q in quizzes: db.add(q)
    
    db.commit()
    return {"message": "Demo data initialized"}

if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
