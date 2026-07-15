import json
import os
from web3 import Web3
from config import settings

class BlockchainConnectionError(Exception):
    pass

class ProductExistsError(Exception):
    pass

class ProductNotFoundError(Exception):
    pass

class TransactionError(Exception):
    pass

class BlockchainService:
    def __init__(self):
        self.w3 = Web3(Web3.HTTPProvider(settings.hardhat_rpc_url))
        if not self.w3.is_connected():
            raise BlockchainConnectionError(f"Failed to connect to blockchain at {settings.hardhat_rpc_url}")

        abi_path = os.path.join(os.path.dirname(__file__), "contract_abi.json")
        with open(abi_path, "r") as f:
            abi = json.load(f)
            
        self.contract_address = Web3.to_checksum_address(settings.contract_address)
        self.contract = self.w3.eth.contract(address=self.contract_address, abi=abi)
        self.private_key = settings.private_key
        if self.private_key:
            self.account = self.w3.eth.account.from_key(self.private_key)
        else:
            self.account = None

    def _send_transaction(self, function_call):
        if not self.account:
            raise TransactionError("Private key not configured.")
        
        try:
            nonce = self.w3.eth.get_transaction_count(self.account.address)
            tx = function_call.build_transaction({
                'chainId': self.w3.eth.chain_id,
                'gas': 2000000,
                'gasPrice': self.w3.eth.gas_price,
                'nonce': nonce,
            })
            
            signed_tx = self.w3.eth.account.sign_transaction(tx, private_key=self.private_key)
            tx_hash = self.w3.eth.send_raw_transaction(signed_tx.raw_transaction) # type: ignore
            receipt = self.w3.eth.wait_for_transaction_receipt(tx_hash)
            
            if receipt.status != 1:
                raise TransactionError("Transaction failed")
                
            return self.w3.to_hex(tx_hash)
        except Exception as e:
            if "already exists" in str(e).lower():
                raise ProductExistsError("Product already exists on the blockchain.")
            if "does not exist" in str(e).lower():
                raise ProductNotFoundError("Product does not exist on the blockchain.")
            raise TransactionError(f"Transaction failed: {str(e)}")

    def create_product(self, product_id: str, manufacturer: str) -> str:
        function_call = self.contract.functions.createProduct(product_id, manufacturer)
        return self._send_transaction(function_call)

    def update_status(self, product_id: str, new_status: str) -> str:
        function_call = self.contract.functions.updateStatus(product_id, new_status)
        return self._send_transaction(function_call)

    def get_product(self, product_id: str) -> dict:
        try:
            result = self.contract.functions.getProduct(product_id).call()
            # outputs: string productId, string manufacturer, string currentStatus, uint256 timestamp
            return {
                "productId": result[0],
                "manufacturer": result[1],
                "currentStatus": result[2],
                "timestamp": result[3]
            }
        except Exception as e:
            if "does not exist" in str(e).lower():
                 raise ProductNotFoundError("Product does not exist.")
            raise ProductNotFoundError(f"Product does not exist or call failed: {str(e)}")

blockchain_service = BlockchainService()
