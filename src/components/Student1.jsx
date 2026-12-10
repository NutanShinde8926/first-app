const Student1 =({name, age, course = "not Assigned"}) =>{
    return(
        <div>
            <h2>{name}</h2>
            <h3>{age}</h3>
            <p>{course}</p>
        </div>
    );
};
export default Student1;