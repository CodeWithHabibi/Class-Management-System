import { useState, useEffect } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";

function StudentPage() {
  const { classId } = useParams();

  const [students, setStudents] = useState([]);
  const [name, setName] = useState("");
  const [rollNumber, setRollNumber] = useState("");

  // Fetch Students of this class
  const fetchStudents = async () => {
    try {
      const res = await axios.get(
        `http://localhost:5000/students/${classId}`
      );
      setStudents(res.data);
    } catch (error) {
      console.error("Error fetching students:", error);
    }
  };

  // Add Student
  const addStudent = async () => {
    if (!name || !rollNumber) {
      alert("Please fill all fields");
      return;
    }

    try {
      await axios.post("http://localhost:5000/students", {
        name,
        rollNumber,
        classId,
      });

      setName("");
      setRollNumber("");
      fetchStudents();
    } catch (error) {
      console.error("Error adding student:", error);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, [classId]);

  return (
    <div>
      <h2>Students</h2>

      <input
        type="text"
        placeholder="Student Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        type="number"
        placeholder="Roll Number"
        value={rollNumber}
        onChange={(e) => setRollNumber(e.target.value)}
      />

      <button onClick={addStudent}>Add Student</button>

      <ul>
        {students.map((student) => (
          <li key={student._id}>
            {student.name} - Roll No: {student.rollNumber}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default StudentPage;

