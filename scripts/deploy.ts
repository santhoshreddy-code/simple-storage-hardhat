import { network } from "hardhat";

const { ethers, networkName } = await network.getOrCreate();

console.log(`Deploying SimpleStorage to ${networkName}...`);
console.log("---");

const simpleStorage = await ethers.deployContract("SimpleStorage");

console.log("Waiting for deployment transaction to confirm...");
await simpleStorage.waitForDeployment();

const contractAddress = await simpleStorage.getAddress();
const [deployer] = await ethers.getSigners();

console.log("---");
console.log("SimpleStorage deployed successfully!");
console.log(`Contract address: ${contractAddress}`);
console.log(`Deployed by: ${deployer.address}`);
console.log(`Network: ${networkName}`);
console.log("---");
console.log(`View on Etherscan: https://sepolia.etherscan.io/address/${contractAddress}`);