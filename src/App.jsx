const App =() =>{
  const SayHello =() =>{
    alert("what");
  }

  return(
    <>
    <h1>Event session</h1>
    <button onClick={SayHello}>Click Me!</button>
    <button onClick={SayHello}>clike here</button>
    </>
  );
};
export default App;


