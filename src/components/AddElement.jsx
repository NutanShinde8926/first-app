import { useState } from "react";

const AddElement = () => {
  const [fruits, setFruits] = useState([
    "Apple",
    "Mango",
    "Banana"
  ]);

  return (
    <>
      <h2>My Fruits list</h2>

      {fruits.map((fruit, index) => (
        <p key={index}>{fruit}</p>
      ))}
    </>
  );
};

export default AddElement;