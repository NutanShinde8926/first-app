import { useState } from "react";

const StudentMarks = () => {
  const [student, setStudent] = useState({
    name: "Rahul",
    marks: 65,
    result: "Pass"
  });

  const UpdateMarks = () => {
    setStudent({
      ...student,
      marks: 85
    });
  };

  return (
    <>
      <h2>Student Result</h2>

      <p>Name: {student.name}</p>
      <p>Marks: {student.marks}</p>
      <p>Result: {student.result}</p>

      <button onClick={UpdateMarks}>
        Update Marks
      </button>
    </>
  );
};

export default StudentMarks;