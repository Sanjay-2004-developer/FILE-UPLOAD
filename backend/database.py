from pymongo import MongoClient
import gridfs

client = MongoClient("mongodb://localhost:27017")

db = client["files_db"]

fs = gridfs.GridFS(db)