import { useState } from "react"

const CounterDay1 =()=>{
    const [count , setCount] = useState(0);
    return(
        <>
        <h1>Counter: {count}</h1>
        <p>Start counter</p>
        <button style={{backgroundColor:"greenyellow"}} onClick={()=>setCount(count+1)}>Increment</button>
        <br />
        <br />
        <button onClick={()=>setCount(count-1)}>Decrement</button>
        </>
    );
};
export default CounterDay1;