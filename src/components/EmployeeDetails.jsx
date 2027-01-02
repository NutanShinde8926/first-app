import { useState } from "react"

const EmployeeDetails =() =>{
const[employee, setEmployee] = useState ({
    name: "Rahul",
    department:"HR",
    salary:25000
});

const updateSalary =()=>{
    setEmployee({
        ...employee,
        salary:30000
    })
}
return (
    <>
    <h1>Employee datails And Updation</h1>
    <p>Name:{employee.name}</p>
    <p>Department:{employee.department}</p>
    <p>Salary:{employee.salary}</p>

    <button onClick={updateSalary}>Upadate salary</button>
    </>
);
};
export default EmployeeDetails;