const Message1 = () =>{
    const Showmessage =()=>{
        alert("hello there ")
    };
    return(
        <>
        <h6>hello there ! click the below button</h6>
        <button onClick={Showmessage}>click!</button>    
        </>
    );
};
export default Message1;