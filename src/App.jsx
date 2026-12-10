const App =() =>{
  const SayHello =(message) =>{
    alert(message);
  }

  return(
    <>
    <h1>Event session</h1>
    <button onClick={()=>SayHello("hi")}>Click Me!</button>
    <button onClick={() => SayHello("Hello")}>Hello</button>
    <button onClick={()=> SayHello("i said hello")}>click me</button>
    </>
  );
};
export default App;


