import AddElement from "./components/AddElement";
import ChangeName from "./components/ChangeName";
import ChangeName1 from "./components/ChangeName1";
import Counter from "./components/Counter";
import CounterDay1 from "./components/CounterDay1";
import Employee from "./components/Employee";
import EmployeeData from "./components/EmployeeData";
import EmployeeDetails from "./components/EmployeeDetails";
import Fruits from "./components/Fruits";
import GreenTheme from "./components/GreenTheme";
import LoginStatus from "./components/LoginStatus";
import Message1 from "./components/Message1";
import MobileDetails from "./components/MobileDetails";
import ProductDetails from "./components/ProductDetails";
import ProductQuantity from "./components/ProductQuantity";
import StudentInfo from "./components/StudentInfo";
import StudentMarks from "./components/StudentMarks";
import Students from "./components/Students";
import Students1 from "./components/Students1";
import FocusInput from "./useRef/FocusInput";

const App = () => {
 return(
  <>
   <h1>Hooks</h1>
   <ProductDetails />
  <GreenTheme />
  <EmployeeDetails />
   <MobileDetails />
  <StudentMarks />
  <ProductQuantity />
  <StudentInfo />
  <FocusInput />
  <ChangeName1 />
  <CounterDay1 />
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