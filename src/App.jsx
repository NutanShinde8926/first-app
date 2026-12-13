import ChangeName from "./components/ChangeName";
import Counter from "./components/Counter";

const App = () => {
 const isStudent = true;
 return(
  <>
  <h1>Hooks</h1>
  <Counter />
  <ChangeName />
  </>
 );

};

export default App;