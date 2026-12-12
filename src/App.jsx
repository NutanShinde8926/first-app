const App = () =>{
  const isLoggeedIn = false;
  return(
    <>
    <h1>welcome to city</h1>
    <p>Hello there !{isLoggeedIn? "Welcome!": "please Welcome"}</p>
    </>
  )
  };
export default App;
