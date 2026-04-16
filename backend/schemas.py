from pydantic import BaseModel
from typing import List, Optional

class UserBase(BaseModel):
    name: str
    phone: str

class UserCreate(UserBase):
    password: str

class UserLogin(BaseModel):
    phone: str
    password: str

class User(UserBase):
    id: int
    is_premium: bool
    is_admin: bool
    streak: int
    
    class Config:
        from_attributes = True

class Token(BaseModel):
    access_token: str
    token_type: str

class TokenData(BaseModel):
    phone: Optional[str] = None

class LessonBase(BaseModel):
    title: str
    duration: str
    order: int
    content_text: Optional[str] = None
    video_url: Optional[str] = None

class LessonCreate(LessonBase):
    course_id: int

class Lesson(LessonBase):
    id: int
    course_id: int
    
    class Config:
        from_attributes = True

class CourseBase(BaseModel):
    title: str
    description: str
    category: str
    emoji: str
    is_premium: bool

class CourseCreate(CourseBase):
    pass

class Course(CourseBase):
    id: int
    lessons: List[Lesson] = []
    
    class Config:
        from_attributes = True

class ResourceBase(BaseModel):
    title: str
    type: str = "PDF"
    size: str
    emoji: str
    url: str

class ResourceCreate(ResourceBase):
    pass

class Resource(ResourceBase):
    id: int
    
    class Config:
        from_attributes = True

class QuizBase(BaseModel):
    topic: str
    question: str
    option_a: str
    option_b: str
    option_c: str
    option_d: str
    correct_option: int
    explanation: Optional[str] = None

class QuizCreate(QuizBase):
    pass

class Quiz(QuizBase):
    id: int
    
    class Config:
        from_attributes = True

class AdminVerify(BaseModel):
    code: str
