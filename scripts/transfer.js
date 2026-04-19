const { ethers } = require("hardhat");

async function main() {
  const proxyAddress = "0x4EA0972feEF943833125289e73bEc17F75ba2dAD"; 
  const toAddress = "0xA8c5f8Fa0f2fD88e06d9Ea9a969587A2887Ff28c"; // CHANGE THIS

  const [signer] = await ethers.getSigners();
  const MyToken = await ethers.getContractAt("MyTokenV1", proxyAddress);

  console.log("Sender address:", signer.address);
  
  // Check balance before attempting transfer
  const balance = await MyToken.balanceOf(signer.address);
  console.log("Current token balance:", ethers.formatUnits(balance, 18));

  const amountToSend = ethers.parseEther("10");

  if (balance < amountToSend) {
    console.error("ERROR: Insufficient token balance for this transfer!");
    return;
  }

  console.log("Transferring tokens...");
  const tx = await MyToken.transfer(toAddress, amountToSend);
  console.log("Transaction hash:", tx.hash);
  
  await tx.wait();
  
  console.log("Transfer complete!");
}

main().catch((error) => {
  console.error("An error occurred:", error.message);
  process.exitCode = 1;
});