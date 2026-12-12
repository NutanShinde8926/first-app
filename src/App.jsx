const App = () =>{
  const showMessage =(message) =>{
    alert(message);
  }
   return(
    <>
    <h1>This is welcome page </h1>
    <button onClick={()=>showMessage("HELLO")}>click here!</button>
    <button onClick={()=>showMessage("How Are You Doing? Good")}>Click Here!</button>
    <button onClick={()=>showMessage("Congratulations you been selected to our company")}>CLICK HERE!</button>
    </>
   )
  };
export default App;
