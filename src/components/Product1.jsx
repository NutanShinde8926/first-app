const Product1 = ({name, price, inStock})=>{
    return(
    <>
    <h2>{name}</h2>
    <h2>price:{price}</h2>
    <h2>{inStock?"available" : "out of stock"}</h2>
    </>
    );
};
export default Product1;
