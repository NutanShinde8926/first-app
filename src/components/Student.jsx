export default function Student({ studentName, studentPhone, studentAddress }) {
  return (
    <>
      <h4>Name: {studentName}</h4>
      <h4>Phone: {studentPhone}</h4>
      <h4>Address: {studentAddress}</h4>
    </>
  );
}