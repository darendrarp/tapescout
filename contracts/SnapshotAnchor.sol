// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

/// @title SnapshotAnchor
/// @notice Anchors TapeScout catalog snapshot hashes on X Layer so anyone can
/// verify "this catalog view existed at this block" without trusting the server.
/// Deployed on X Layer testnet (chain 1952) for the hackathon demo; the same
/// contract works unchanged on X Layer mainnet (196).
contract SnapshotAnchor {
    struct Anchor {
        bytes32 snapshotHash;
        uint64 sourceBlock; // X Layer mainnet block the catalog was read at
        address observer;
        uint64 anchoredAt;
    }

    Anchor[] public anchors;
    mapping(bytes32 => uint256) public indexOf; // snapshotHash -> anchors index + 1

    event Anchored(bytes32 indexed snapshotHash, uint64 sourceBlock, address indexed observer, uint256 index);

    function anchor(bytes32 snapshotHash, uint64 sourceBlock) external returns (uint256 index) {
        require(snapshotHash != bytes32(0), "zero hash");
        require(indexOf[snapshotHash] == 0, "already anchored");
        anchors.push(Anchor(snapshotHash, sourceBlock, msg.sender, uint64(block.timestamp)));
        index = anchors.length - 1;
        indexOf[snapshotHash] = index + 1;
        emit Anchored(snapshotHash, sourceBlock, msg.sender, index);
    }

    function count() external view returns (uint256) {
        return anchors.length;
    }

    function verify(bytes32 snapshotHash) external view returns (bool found, uint64 sourceBlock, address observer) {
        uint256 i = indexOf[snapshotHash];
        if (i == 0) return (false, 0, address(0));
        Anchor storage a = anchors[i - 1];
        return (true, a.sourceBlock, a.observer);
    }
}
