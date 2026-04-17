import { expect } from "chai";
import hre from "hardhat";

const { ethers, networkHelpers } = await hre.network.create();

describe("SimpleStorage", function () {

  async function deploySimpleStorage() {
    const [owner] = await ethers.getSigners();
    const simpleStorage = await ethers.deployContract("SimpleStorage");
    return { simpleStorage, owner };
  }

  describe("Deployment", function () {

    it("should set the deployer as the owner", async function () {
      const { simpleStorage, owner } = await networkHelpers.loadFixture(deploySimpleStorage);
      expect(await simpleStorage.owner()).to.equal(owner.address);
    });

    it("should initialize storedNumber to zero", async function () {
      const { simpleStorage } = await networkHelpers.loadFixture(deploySimpleStorage);
      expect(await simpleStorage.storedNumber()).to.equal(0n);
    });

  });

  describe("setNumber", function () {

    it("should allow the owner to set a new number", async function () {
      const { simpleStorage } = await networkHelpers.loadFixture(deploySimpleStorage);
      await simpleStorage.setNumber(42n);
      expect(await simpleStorage.storedNumber()).to.equal(42n);
    });

    it("should reject non-owner from setting a number", async function () {
      const { simpleStorage } = await networkHelpers.loadFixture(deploySimpleStorage);

      const nonOwnerAddress = "0xaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa";
      await networkHelpers.impersonateAccount(nonOwnerAddress);
      await networkHelpers.setBalance(nonOwnerAddress, ethers.parseEther("1.0"));
      const nonOwnerSigner = await ethers.getSigner(nonOwnerAddress);

      await expect(
        simpleStorage.connect(nonOwnerSigner).setNumber(999n)
      ).to.be.revertedWith("Only the owner can change the number");
    });

  });

  describe("getNumber", function () {

    it("should return the correct stored number", async function () {
      const { simpleStorage } = await networkHelpers.loadFixture(deploySimpleStorage);
      await simpleStorage.setNumber(777n);
      expect(await simpleStorage.getNumber()).to.equal(777n);
    });

  });

});