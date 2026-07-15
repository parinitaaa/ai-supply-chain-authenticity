from datetime import datetime
from typing import Optional
from pydantic import BaseModel, Field

class ProductModel(BaseModel):
    product_id: str
    product_name: str
    description: str
    image_url: str
    batch_number: str
    manufacturer: str
    created_at: datetime = Field(default_factory=datetime.utcnow)
