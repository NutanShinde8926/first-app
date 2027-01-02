import { useState } from "react";

const MobileDetails =()=>{
   
    const [mobile, setMobile]= useState({
        Name: "samsung",
        Price: 30000,
        RAM: "8GB"
    })

    const ChangePrice=()=>{
        setMobile ({
            ...mobile,
            Price:27000
        });
    }

    return(
        <>
        <h1>Mobile Details</h1>
        <p>Name:{mobile.Name}</p>
        <p>Price:{mobile.Price}</p>
        <p>RAM:{mobile.RAM}</p>

        <button onClick={ChangePrice}>Apply Discount</button>
        </>
    );
};
export default MobileDetails;