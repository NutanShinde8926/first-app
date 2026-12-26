import AddElement from "./components/AddElement";
import ChangeName from "./components/ChangeName";
import Counter from "./components/Counter";
import Employee from "./components/Employee";
import EmployeeData from "./components/EmployeeData";
import Fruits from "./components/Fruits";
import LoginStatus from "./components/LoginStatus";
import Message1 from "./components/Message1";
import Students from "./components/Students";
import Students1 from "./components/Students1";

const App = () => {
 return(
  <>
  <h1>Hooks</h1>
  <Message1 />
  <LoginStatus />
  <Counter />
  <ChangeName />
  <Employee />
  <EmployeeData />
  <AddElement />
  <Fruits />
  <Students />
  <Students1
  name = "Rahul"
  age =  {23}
  course = "React"
 />
  </>
 );
};

export default App;