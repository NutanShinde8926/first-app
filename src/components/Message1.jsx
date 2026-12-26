const Message1 = () =>{
    const Showmessage =()=>{
        alert("hello there ")
    };
    return(
        <>
        <h1>hello there ! click the below button</h1>
        <button onClick={Showmessage}>click!</button>    
        </>
    );
};
export default Message1;