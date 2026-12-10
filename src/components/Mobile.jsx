export default function Mobile(props) {
  return (
    <>
      <h2>Brand Name: {props.brand}</h2>
      <h2>Model Name: {props.model}</h2>
      <h2>RAM: {props.ram}</h2>
      <h2>Storage: {props.storage}</h2>
      <h2>Price: {props.price}</h2>
    </>
  );
}