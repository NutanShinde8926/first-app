import { useState } from "react";

const ProductDetails = () => {

    const [product, setProduct] = useState({
        name: "Laptop",
        price: 55000,
        quantity: 1
    });

    // Function to apply discount
    const ApplyDiscount = () => {
        setProduct({
            ...product,
            price: 50000
        });
    };

    // Function to increase quantity
    const AddQuantity = () => {
        setProduct({
            ...product,
            quantity: product.quantity + 1
        });
    };

    return (
        <>
            <h1>Product Details</h1>

            <p>Name: {product.name}</p>
            <p>Price: ₹{product.price}</p>
            <p>Quantity: {product.quantity}</p>

            <button onClick={ApplyDiscount}>
                Apply Discount
            </button>

            <button onClick={AddQuantity}>
                Add Quantity
            </button>
        </>
    );
};

export default ProductDetails;