
import { useState } from "react";

const Fruits = () => {
  const [fruits, setFruits] = useState([
    "Apple",
    "Mango",
    "Banana"
  ]);

  const addFruit = () => {
    setFruits([...fruits, "Orange"]);
  };

  return (
    <>
      <h2>My Fruit List</h2>

      {fruits.map((fruit, index) => (
        <p key={index}>{fruit}</p>
      ))}

      <button onClick={addFruit}>Add Fruit</button>
    </>
  );
};

export default Fruits;
