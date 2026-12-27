import { useState } from "react"

const StudentInfo = ()=>{
    const [name, setName]=useState("Shinde");
    const [age, setAge]=useState(22);
    const [course, setCourse]=useState("Python");

    return(
        <>
        <h1>Student Information</h1>
        <p> Name:{name}</p>
         <button onClick={()=>setName("Nutan")}>change Name</button>
        <p>Age:{age}</p>
         <button onClick={()=>setAge(23)}>change Age</button>
        <p>Course:{course}</p>
        <button onClick={()=>setCourse("java")}>change Course</button>
        </>
    );
};
export default StudentInfo;