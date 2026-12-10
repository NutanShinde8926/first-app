import Product1 from "./components/Product1"

const App =()=>{
  return(
    <>
    <h1>product store</h1>

    <Product1 
    name = "laptop"
    price = {45000}
    inStock = {true}
    />

    <Product1
    name = "Mobile"
    price = {17600}
    inStock = {false}

    />

    <Product1
    name = "Headphones"
    price = {2000}
    inStock = {true}
    />

    </>
  );
};
export default App;
















// import Student1 from "./components/Student1"

// const App =() =>{
//   return(
//     <>
//     <h1>Student Infromation</h1>
//     <Student1 
//     name = "nutan"
//     age = {23}
//     course = "Java"
//     />

//     <Student1 
//     name = "pooja"
//     age = {21}
//     // course = "zoology"
//     />

//     <Student1 
//     name = "anjum"
//     age = {22}
//     course = "python"
//     />

//     </>
//   );
// };
// export default App;




// import Product from "./components/product";

// const App = () =>{
//   return(
//     <>
//     <h1>My Shopping App</h1>
//     <Product 
//     name = "Laptop"
//     price = {44000}
//     category = "Electronics"
//     />

//     <Product
//     name = "shoes"
//     price = {2000}
//     category = "fashion"
//     />

//     <Product 
//     name = "Watch"
//     price = {1500}
//     category = "accessories"
//     />

//     <Product 
//     name = "Mobile"
//     price = {17000}
//     category = "Electronics"
//     />
    
//     </>
//   );
// };

// export default App;