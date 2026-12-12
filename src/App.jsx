const App = () => {
  const isLoggedIn = true;

  return (
    <>
      <h1>Google</h1>

      {isLoggedIn ? "Welcome Back!" : "Please Login"}

      <button onClick={() => alert("Login button clicked!")}>
        Login
      </button>
    </>
  );
};

export default App;