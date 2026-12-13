import { useState } from "react"

const ChangeName =()=>{
const[name, setName] = useState("Nutan");
return(
    <>
    <h1>my name is {name}</h1>
    <button onClick={()=>setName("Shinde")}>Change to Surname</button>
    </>
);
};
export default ChangeName;