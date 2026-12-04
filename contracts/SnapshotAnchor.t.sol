// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import {SnapshotAnchor} from "./SnapshotAnchor.sol";

contract SnapshotAnchorTest {
    SnapshotAnchor anchor;

    function setUp() public {
        anchor = new SnapshotAnchor();
    }

    function testAnchorAndVerify() public {
        bytes32 h = keccak256("catalog-block-77583737");
        uint256 idx = anchor.anchor(h, 77583737);
        require(idx == 0, "first index");
        require(anchor.count() == 1, "count");
        (bool found, uint64 blk, address obs) = anchor.verify(h);
        require(found && blk == 77583737 && obs == address(this), "verify");
    }

    function testRejectsDuplicateAndZero() public {
        bytes32 h = keccak256("dup");
        anchor.anchor(h, 1);
        try anchor.anchor(h, 2) { revert("duplicate accepted"); } catch {}
        try anchor.anchor(bytes32(0), 3) { revert("zero accepted"); } catch {}
        (bool found,,) = anchor.verify(keccak256("missing"));
        require(!found, "missing must not verify");
    }
}
