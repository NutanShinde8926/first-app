const App = ()=>{
  const isLoggedIn = false;
    return(
     <>
     <h1>google</h1>
     {isLoggedIn && "welcome back"}
     </>
    );
};
export default App;
