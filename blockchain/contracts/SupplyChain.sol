// SPDX-License-Identifier: MIT
pragma solidity ^0.8.28;

contract SupplyChain {

    struct Product {
        string productId;
        string manufacturer;
        string status;
        uint256 createdAt;
        bool exists;
    }

    mapping(string => Product) private products;

    event ProductCreated(
        string productId,
        string manufacturer,
        uint256 timestamp
    );

    event StatusUpdated(
        string productId,
        string newStatus,
        uint256 timestamp
    );

    function createProduct(
        string memory _productId,
        string memory _manufacturer
    ) public {

        require(
            !products[_productId].exists,
            "Product already exists"
        );

        products[_productId] = Product({
            productId: _productId,
            manufacturer: _manufacturer,
            status: "Manufactured",
            createdAt: block.timestamp,
            exists: true
        });

        emit ProductCreated(
            _productId,
            _manufacturer,
            block.timestamp
        );
    }

    function updateStatus(
        string memory _productId,
        string memory _newStatus
    ) public {

        require(
            products[_productId].exists,
            "Product does not exist"
        );

        products[_productId].status = _newStatus;

        emit StatusUpdated(
            _productId,
            _newStatus,
            block.timestamp
        );
    }

    function getProduct(
        string memory _productId
    )
        public
        view
        returns (
            string memory,
            string memory,
            string memory,
            uint256
        )
    {
        require(
            products[_productId].exists,
            "Product does not exist"
        );

        Product memory p = products[_productId];

        return (
            p.productId,
            p.manufacturer,
            p.status,
            p.createdAt
        );
    }
}