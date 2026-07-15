import os
from pydantic_settings import BaseSettings

class Settings(BaseSettings):
    hardhat_rpc_url: str = os.getenv("HARDHAT_RPC_URL", "http://127.0.0.1:8545")
    private_key: str = os.getenv("PRIVATE_KEY", "")
    contract_address: str = os.getenv("CONTRACT_ADDRESS", "")
    mongo_uri: str = os.getenv("MONGO_URI", "mongodb://localhost:27017")
    anthropic_api_key: str = os.getenv("ANTHROPIC_API_KEY", "")

    class Config:
        env_file = ".env"

settings = Settings()
