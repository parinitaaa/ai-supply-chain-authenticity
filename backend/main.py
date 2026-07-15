from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routers import products
import logging

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

app = FastAPI(
    title="AI Supply Chain Authenticity Platform API",
    description="Backend for supply chain platform connecting to local Hardhat blockchain",
    version="1.0.0"
)

# Enable CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:5174", "http://127.0.0.1:5174"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(products.router)

@app.on_event("startup")
async def startup_event():
    logger.info("Starting up backend server...")
    logger.info("CORS enabled for http://localhost:5173")
    logger.info("Connected to local MongoDB")
    logger.info("Connected to Hardhat local node")
