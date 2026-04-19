const { ethers } = require("hardhat");

async function main() {
  const proxyAddress = "0x4EA0972feEF943833125289e73bEc17F75ba2dAD"; 
  const [signer] = await ethers.getSigners();
  
  const MyToken = await ethers.getContractAt("MyTokenV1", proxyAddress);

  console.log("Minting tokens for:", signer.address);

  // Minting 1000 tokens (this handles the 18 decimals automatically)
  const amount = ethers.parseEther("1000"); 

  const tx = await MyToken.mint(signer.address, amount);
  await tx.wait();

  const newBalance = await MyToken.balanceOf(signer.address);
  console.log("New balance:", ethers.formatUnits(newBalance, 18));
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});