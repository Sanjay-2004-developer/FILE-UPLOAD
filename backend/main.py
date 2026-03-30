from fastapi import FastAPI, UploadFile, File, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pymongo import MongoClient
import gridfs
import os

app = FastAPI()

# Allow frontend access (React / Vite)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # change to your frontend domain after deployment
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# MongoDB connection using environment variable
MONGO_URL = os.getenv("MONGO_URL")

if not MONGO_URL:
    raise Exception("MONGO_URL environment variable not set")

client = MongoClient(MONGO_URL)

db = client["files_db"]

fs = gridfs.GridFS(db)


# Health check route
@app.get("/")
def home():
    return {"message": "File Uploader API running 🚀"}


# Upload endpoint
@app.post("/upload")
async def upload_file(file: UploadFile = File(...)):

    try:

        contents = await file.read()

        file_id = fs.put(contents, filename=file.filename)

        return {
            "message": "File uploaded successfully",
            "filename": file.filename,
            "file_id": str(file_id)
        }

    except Exception as e:

        raise HTTPException(
            status_code=500,
            detail=f"File upload failed: {str(e)}"
        )