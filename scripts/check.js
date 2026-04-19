const { ethers } = require("hardhat");

async function main() {
  const proxyAddress = "0x4EA0972feEF943833125289e73bEc17F75ba2dAD";

  const token = await ethers.getContractAt("MyTokenV2", proxyAddress);

  console.log("Version:", await token.version());
  console.log("Balance:", (await token.balanceOf("0x8C530A08cdFD2Cc91632afd58C3d27384C4Add77")).toString());
}

main().catch(console.error);