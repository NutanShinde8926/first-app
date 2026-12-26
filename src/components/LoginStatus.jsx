const LoginStatus = () =>{
      const IsLoggeIn = false;
    return(
        <>
         <h1 style={{color:"green"}}>
            {IsLoggeIn? "welcome user!" : "No User Found"}
            </h1>

         <button style={{color:"red"}}  onClick={()=>alert ("Login Successfully!")}>
            please Login
            </button>
        </>
    );
};
export default LoginStatus;