import { network } from "hardhat";

async function main() {

    const { ethers } = await network.connect();

    const SupplyChain = await ethers.getContractFactory("SupplyChain");

    const contract = await SupplyChain.deploy();

    await contract.waitForDeployment();

    console.log("====================================");
    console.log("SupplyChain deployed successfully!");
    console.log("Contract Address:");
    console.log(await contract.getAddress());
    console.log("====================================");

}

main().catch((err) => {
    console.error(err);
    process.exit(1);
});