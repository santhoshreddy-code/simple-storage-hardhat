// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract SimpleStorage {
    uint256 public storedNumber;
    address public owner;

    constructor() {
        owner = msg.sender;
    }

    function setNumber(uint256 _newNumber) public {
        require(msg.sender == owner, "Only the owner can change the number");
        storedNumber = _newNumber;
    }

    function getNumber() public view returns (uint256) {
        return storedNumber;
    }
}