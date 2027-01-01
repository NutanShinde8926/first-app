import { useState } from "react";

const MobileDetails =()=>{
   
    const [mobile, setMobile]= useState({
        Name: "samsung",
        Price: 30000,
        RAM: "8GB"
    })

    const ChnagePrice=()=>{
            
        }

    return(
        <>
        <h1>Mobile Details</h1>
        <p>this is details</p>
        </>
    );
};
export default MobileDetails;