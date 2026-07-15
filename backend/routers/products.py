from fastapi import APIRouter, HTTPException, status
from schemas.product import ProductCreate, ProductStatusUpdate
from models.product import ProductModel
from database import products_collection
from services.blockchain_service import blockchain_service, ProductExistsError, ProductNotFoundError, TransactionError
from services.qr_service import qr_service
from config import settings

router = APIRouter(prefix="/api/products", tags=["Products"])

@router.post("", status_code=status.HTTP_201_CREATED)
def create_product(product: ProductCreate):
    # Check if already exists in MongoDB
    if products_collection.find_one({"product_id": product.product_id}):
        raise HTTPException(status_code=400, detail="Product ID already exists in metadata.")
        
    try:
        # Create on blockchain
        tx_hash = blockchain_service.create_product(product.product_id, product.manufacturer)
    except ProductExistsError as e:
        raise HTTPException(status_code=400, detail=str(e))
    except TransactionError as e:
        raise HTTPException(status_code=500, detail=str(e))
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Blockchain error: {str(e)}")

    # Save to MongoDB
    product_model = ProductModel(**product.dict())
    products_collection.insert_one(product_model.dict())

    # Generate QR Code
    qr_code = qr_service.generate_qr_base64(product.product_id)

    return {
        "transaction_hash": tx_hash,
        "contract_address": settings.contract_address,
        "qr_code": qr_code,
        "blockchain_status": "Created"
    }

@router.get("/{product_id}")
def get_product(product_id: str):
    try:
        blockchain_data = blockchain_service.get_product(product_id)
    except ProductNotFoundError as e:
        raise HTTPException(status_code=404, detail=str(e))
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
        
    metadata = products_collection.find_one({"product_id": product_id}, {"_id": 0})
    if not metadata:
        metadata = {}

    return {
        "blockchain": blockchain_data,
        "metadata": metadata
    }

@router.patch("/{product_id}/status")
def update_product_status(product_id: str, status_update: ProductStatusUpdate):
    try:
        tx_hash = blockchain_service.update_status(product_id, status_update.status)
    except ProductNotFoundError as e:
        raise HTTPException(status_code=404, detail=str(e))
    except TransactionError as e:
        raise HTTPException(status_code=500, detail=str(e))
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

    return {
        "new_status": status_update.status,
        "transaction_hash": tx_hash
    }
