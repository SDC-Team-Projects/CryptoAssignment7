const { ethers, upgrades } = require("hardhat");

async function main() {
  const Token = await ethers.getContractFactory("MyTokenV1");

  const token = await upgrades.deployProxy(Token, [], {
    initializer: "initialize"
  });

  await token.waitForDeployment();

  console.log("Proxy deployed to:", await token.getAddress());
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});