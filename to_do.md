# Features & Task Checklist — AI Supply Chain Authenticity Platform

**Tech Stack:** React + Vite + FastAPI (Python) + MongoDB + Solidity + Hardhat (Local Network) + web3.py + Claude API

> **Note:** Hardhat/Solidity tooling stays Node.js (Day 1 only). The blockchain runs locally using `npx hardhat node`, and all blockchain interactions occur through your FastAPI backend using `web3.py`. No MetaMask, Alchemy, Sepolia, public RPC, or test ETH is required.

---

# Day 1 — Local Blockchain Setup & Smart Contract

- [ ] Install Node.js (if not already installed)
- [ ] Initialize Hardhat project

  ```bash
  npx hardhat init
  ```

- [ ] Install Hardhat dependencies
- [ ] Start the local Hardhat blockchain

  ```bash
  npx hardhat node
  ```

- [ ] Verify the local JSON-RPC endpoint

  ```
  http://127.0.0.1:8545
  ```

- [ ] Note one of Hardhat's pre-funded development accounts and its private key
- [ ] Create a `.env` file containing

  ```env
  HARDHAT_RPC_URL=http://127.0.0.1:8545
  PRIVATE_KEY=<Hardhat Account Private Key>
  ```

- [ ] Configure `hardhat.config.js` for the local Hardhat network
- [ ] Write `SupplyChain.sol`
  - `createProduct()`
  - `updateStatus()`
  - `getProduct()`
- [ ] Write deployment script (`scripts/deploy.js`)
- [ ] Deploy the contract locally

  ```bash
  npx hardhat run scripts/deploy.js --network localhost
  ```

- [ ] Save the deployed contract address
- [ ] Store the contract address in `.env`

  ```env
  CONTRACT_ADDRESS=0x...
  ```

- [ ] Copy the contract ABI from

  ```
  artifacts/contracts/SupplyChain.sol/SupplyChain.json
  ```

- [ ] Test
  - `createProduct()`
  - `getProduct()`
  - `updateStatus()`

  using a Hardhat script

- [ ] Confirm transactions appear in the Hardhat node console

> **Note:** Every time you restart `npx hardhat node`, the blockchain resets. Simply redeploy the contract and update the contract address in `.env`.

---

# Day 2 — Backend Integration (FastAPI + web3.py)

- [ ] Create FastAPI project structure

  ```
  backend/
  ├── main.py
  ├── routers/
  ├── services/
  └── models/
  ```

- [ ] Create Python virtual environment
- [ ] Install dependencies

  ```text
  fastapi
  uvicorn
  web3
  python-dotenv
  pymongo
  anthropic
  qrcode
  pillow
  ```

- [ ] Create `.env`

  ```env
  HARDHAT_RPC_URL=http://127.0.0.1:8545
  PRIVATE_KEY=<Hardhat Private Key>
  CONTRACT_ADDRESS=0x...
  MONGO_URI=...
  ANTHROPIC_API_KEY=...
  ```

- [ ] Confirm `.env` is in `.gitignore`
- [ ] Copy the contract ABI into

  ```
  services/contract_abi.json
  ```

- [ ] Connect `web3.py` to

  ```
  http://127.0.0.1:8545
  ```

- [ ] Load the ABI and contract address
- [ ] Create contract instance
- [ ] Configure transaction signing using the Hardhat development account private key
- [ ] Write
  - `create_product()`
  - `update_status()`
  - `get_product()`
- [ ] Build API routes
  - `POST /api/products`
  - `GET /api/products/{product_id}`
  - `PATCH /api/products/{product_id}/status`
- [ ] Configure MongoDB for off-chain data
  - Product descriptions
  - Images
  - Users
  - Metadata
- [ ] Enable CORS for

  ```
  localhost:5173
  ```

- [ ] Test every API endpoint using Swagger or curl
- [ ] Handle contract errors gracefully

---

# Day 3 — QR Code & Manufacturer Portal

- [ ] Generate QR code containing Product ID using `qrcode` + `pillow`
- [ ] Return QR code in API response
- [ ] Build manufacturer registration page
- [ ] Product Name
- [ ] Manufacturer
- [ ] Batch Number
- [ ] Manufacturing Date
- [ ] Connect form to `POST /api/products`
- [ ] Display generated QR code
- [ ] Allow QR download
- [ ] Prevent duplicate Product IDs
- [ ] Validate required fields

---

# Day 4 — Distributor/Retailer Update Flow

- [ ] Build scan/enter Product ID page
- [ ] Status selector
  - Manufactured
  - Warehouse
  - Distributor
  - Retail
  - Sold
- [ ] Connect to `PATCH /api/products/{product_id}/status`
- [ ] Display success confirmation
- [ ] Handle missing products gracefully

---

# Day 5 — Customer Verification

- [ ] Build verification page
- [ ] Scan or enter Product ID
- [ ] Call `GET /api/products/{product_id}`
- [ ] Show blockchain journey timeline

  ```text
  Manufacturer
      ↓
  Warehouse
      ↓
  Distributor
      ↓
  Retail
      ↓
  Sold
  ```

- [ ] Display

  ```
  ✅ Genuine Product
  ```

- [ ] Display

  ```
  ⚠ Possible Counterfeit
  ```

  if the Product ID doesn't exist on-chain

- [ ] Optimize for mobile

---

# Day 6 — AI Risk Scoring

- [ ] Design Claude prompt using
  - Journey history
  - Timestamps
  - Locations
  - Shipment status
- [ ] Build FastAPI endpoint calling Claude
- [ ] Parse AI response
- [ ] Generate risk score
- [ ] Display risk score on verification page
- [ ] Create admin dashboard
- [ ] Flag
  - Suspicious scan patterns
  - Repeated scans
  - Impossible travel
  - High-risk distributors
- [ ] *(Stretch)* Shipment delay prediction

---

# Day 7 — Demo Preparation

- [ ] Seed realistic products into MongoDB
- [ ] Create blockchain entries for seeded products
- [ ] Seed fraudulent products for demonstration
- [ ] Move every secret into `.env`
  - Hardhat Private Key
  - Hardhat RPC URL
  - Mongo URI
  - Claude API Key
  - Contract Address
- [ ] Confirm `.gitignore` excludes `.env`
- [ ] Write README
  - Install dependencies
  - Start Hardhat node
  - Deploy contract
  - Configure `.env`
  - Run FastAPI
  - Run React frontend
- [ ] Test complete flow

  ```text
  Create Product
      ↓
  Blockchain Transaction
      ↓
  Generate QR
      ↓
  Update Status
      ↓
  Customer Verification
      ↓
  AI Risk Analysis
  ```

- [ ] Prepare demo talking points
- [ ] Push final code to GitHub

---

# Stretch Goals

- [ ] Simulate IoT temperature/spoilage data
- [ ] AI demand forecasting
- [ ] Multi-language verification page
- [ ] Export product history as PDF certificate

---

