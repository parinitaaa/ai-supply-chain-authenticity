from pydantic import BaseModel, constr

class ProductCreate(BaseModel):
    product_id: constr(min_length=1) # type: ignore
    product_name: constr(min_length=1) # type: ignore
    manufacturer: constr(min_length=1) # type: ignore
    description: constr(min_length=1) # type: ignore
    batch_number: constr(min_length=1) # type: ignore
    image_url: constr(min_length=1) # type: ignore

class ProductStatusUpdate(BaseModel):
    status: constr(min_length=1) # type: ignore
