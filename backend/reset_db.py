import models, database
import logging

logging.basicConfig(level=logging.INFO)
try:
    models.Base.metadata.drop_all(bind=database.engine)
    models.Base.metadata.create_all(bind=database.engine)
    print("Database tables recreated successfully.")
except Exception as e:
    import traceback
    traceback.print_exc()
