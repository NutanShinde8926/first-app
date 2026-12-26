const Message1 = () =>{
    const ShowMessage =(message)=>{
        alert(message)
    };
    return(
        <>
        <h1>hello there ! click the below button</h1>
        <button onClick={()=>ShowMessage("Good morning")}>click!</button>
        <button onClick={()=>ShowMessage("Good afternoon")}>click1</button>
        <button onClick={()=>ShowMessage("Good evening")}>click2</button>
        
        </>
    );
};
export default Message1;