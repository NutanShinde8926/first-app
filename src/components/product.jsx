const Product = ({name, price, category = "not assigned"}) =>{
    return(
        <div>
            <h2>{name}</h2>
            <h2>{price}</h2>
            <p>{category}</p>
        </div>
    );
};
export default Product;

// const Product =(props) =>{
//     return(
//         <div>
//         <h2>{props.name}</h2>
//         <h2>price:{props.price}</h2>
//         <p>{props.category}</p>
//         </div>
//     );
// };
// export default Product;