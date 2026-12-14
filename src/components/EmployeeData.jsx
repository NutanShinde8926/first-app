import { useState } from "react"

const EmployeeData =()=>{
    const[name, setName] = useState("Nutan");
    const[age, setAge] = useState(20);
    const[city, setCity] = useState("mumbai");

    return(
        <>
        <h1>Employee Details</h1>
        <h2>Name:{name}</h2>
        <h2>Age:{age}</h2>
        <h2>City:{city}</h2>
        <button onClick={()=>setName("shree")}>Change Name</button>
        <button onClick={()=>setAge(21)}>Change Age</button>
        <button onClick={()=>setCity("london")}>Change City</button>
        </>
    );
};
export default EmployeeData;