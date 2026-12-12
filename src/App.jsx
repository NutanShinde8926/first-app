const App = () =>{
  const showMessage =(message) =>{
    alert("message");
  }
   return(
    <>
    <h1>This is welcome page </h1>
    <button onClick={()=>alert("HELLO")}>click here!</button>
    <button onClick={()=>alert("How Are You Doing? Good")}>Click Here!</button>
    <button onClick={()=>alert("Congratulations you been selected to our company")}>CLICK HERE!</button>
    </>
   )
  };
export default App;
