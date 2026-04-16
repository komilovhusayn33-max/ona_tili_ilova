import models, database
from sqlalchemy.orm import Session

def seed():
    db = database.SessionLocal()
    try:
        # Create Tables
        models.Base.metadata.create_all(bind=database.engine)
        
        # Check if courses already exist
        if db.query(models.Course).count() == 0:
            print("Seeding courses...")
            courses = [
                models.Course(title="Ona Tili va Adabiyot", category="free", description="Darsliklar va asosiy qoidalar", emoji="📚", is_premium=False),
                models.Course(title="Grammatika", category="grammar", description="Morfologiya va Sintaksis", emoji="📖", is_premium=False),
                models.Course(title="Mock Imtihonlar", category="mock", description="Milliy sertifikat darajasidagi testlar", emoji="📝", is_premium=True),
                models.Course(title="Esse Yozish", category="esse", description="Esse yozish texnikasi va shablonlar", emoji="✍️", is_premium=True)
            ]
            db.add_all(courses)
            db.commit()

        # Check if resources exist
        if db.query(models.Resource).count() == 0:
            print("Seeding resources...")
            resources = [
                models.Resource(title="Grammatika qo'llanma", category="Grammatika", type="PDF", size="2.4 MB", emoji="📕", url="#"),
                models.Resource(title="Adabiyot xrestomatiya", category="Adabiyot", type="PDF", size="5.1 MB", emoji="📘", url="#"),
                models.Resource(title="Fonetika jadvali", category="Grammatika", type="IMG", size="1.2 MB", emoji="🖼️", url="#")
            ]
            db.add_all(resources)
            db.commit()

        print("✅ Database seeding completed!")
    except Exception as e:
        print(f"❌ Error seeding database: {e}")
    finally:
        db.close()

if __name__ == "__main__":
    seed()
