import { useRef } from "react"

const FocusInput =()=>{
    const inputRef = useRef(null);
    const FocusBox = ()=>{
        inputRef.current.focus();
    };

    return(
     <>
     <h1>useRef Example</h1>
     <input 
      type ="text"
      ref={inputRef}
      placeholder="Enter your name"
     />

     <button onClick={FocusBox}>focus input</button>
     </>
    );   
};
export default FocusInput;