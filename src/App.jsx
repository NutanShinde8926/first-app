const App =() =>{
  const SayHello =() =>{
    alert("Hello! this is my 1st even program");
  }

  return(
    <>
    <h1>Event session</h1>
    <button onClick={SayHello}>Click Me!</button>
    </>
  );
};
export default App;


