import { useState } from "react"

const ChangeName1 =()=>{
    const[name, setName] = useState("Shinde");
    return(
        <>
        <h1 style={{color:"green"}}>My Name is {name}</h1>
        <button style={{backgroundColor:"royalblue"}}  onClick={()=>setName("Nutan")}>Change Name</button>
        </>
    );
};
export default ChangeName1;