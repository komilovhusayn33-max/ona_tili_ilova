import traceback
try:
    import models, database
    db = database.SessionLocal()
    user = models.User(name='Husayn', phone='+998884474321', hashed_password='pwd')
    db.add(user)
    db.commit()
    print('Success')
except Exception as e:
    traceback.print_exc()
