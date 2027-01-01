
import { useState } from "react";

const ProductQuantity = () => {

    const [product, setProduct] = useState({
        productName: "Laptop",
        price: 55000,
        quantity: 1
    });

    const IncreaseQuantity = () => {
        setProduct({
            ...product,
            quantity: product.quantity + 1
        });
    };

    return (
        <>
            <h1>Product Details</h1>

            <p>Product: {product.productName}</p>
            <p>Price: ₹{product.price}</p>
            <p>Quantity: {product.quantity}</p>

            <button onClick={IncreaseQuantity}>
                Add Quantity
            </button>
        </>
    );
};

export default ProductQuantity;
 