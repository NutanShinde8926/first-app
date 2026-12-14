import { useState } from "react"

const Employee =()=>{
    const [emp, setEmp] = useState({
        name:"Nutan",
        age:25,
        salary:45000
    });

    const updateSalry =()=>{
        setEmp(data=>{
            return{
            ...data,
            salary:90000,
            name:"riu"
            };
        });
    }

    return(
        <>
        <h1>Employee Details</h1>
        <p>Name:{emp.name}</p>
        <p>Age:{emp.age}</p>
        <p>Salary:{emp.salary}</p>

        <button onClick={updateSalry}>UpdateSalary</button>
        </>
    )
};
export default Employee;