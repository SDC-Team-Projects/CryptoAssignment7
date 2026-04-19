const { ethers, upgrades } = require("hardhat");

async function main() {
  const proxyAddress = "0x4EA0972feEF943833125289e73bEc17F75ba2dAD";

  const TokenV2 = await ethers.getContractFactory("MyTokenV2");

  const tx = await upgrades.upgradeProxy(proxyAddress, TokenV2);

  console.log("Upgrade successful");
}

main().catch(console.error);