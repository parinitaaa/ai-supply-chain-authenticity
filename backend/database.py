from pymongo import MongoClient
from pymongo.errors import ConnectionFailure
from config import settings

try:
    client = MongoClient(settings.mongo_uri)
    db = client["ai_supply_chain"]
    products_collection = db["products"]
except ConnectionFailure as e:
    print(f"Failed to connect to MongoDB: {e}")
    raise e
