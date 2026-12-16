import AddElement from "./components/AddElement";
import ChangeName from "./components/ChangeName";
import Counter from "./components/Counter";
import Employee from "./components/Employee";
import EmployeeData from "./components/EmployeeData";
import Fruits from "./components/Fruits";

const App = () => {
 return(
  <>
  <h1>Hooks</h1>
  <Counter />
  <ChangeName />
  <Employee />
  <EmployeeData />
  <AddElement />
  <Fruits />
  </>
 );

};

export default App;