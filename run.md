1) create a blockchain folder:
   npm install --save-dev hardhat
   npx hardhat --init

2) npm install dotenv   

3) npx hardhat node

4) terminal 1
cd blockchain
   npm install --save-dev @nomicfoundation/hardhat-ethers ethers
   npx hardhat compile
   npx hardhat node
   
5) terminal 2
   cd blockchain
   npx hardhat run scripts/deploy.ts --network localhost 

backend: terminal 3:
  python -m venv venv
  .\venv\Scripts\Activate.ps1
  python -m pip install --upgrade pip
  pip install -r requirements.txt
  create .env
  connect mongodb
  uvicorn main:app --reload

frontend: terminal 4
  npm install
  npm run dev
  