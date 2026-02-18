import { useState, useEffect } from "react";
import axios from "axios";

function TeacherPage() {
  const [teachers, setTeachers] = useState([]);
  const [name, setName] = useState("");
  const [subject, setSubject] = useState("");

  const fetchTeachers = async () => {
    const res = await axios.get("http://localhost:5000/teachers");
    setTeachers(res.data);
  };

  const addTeacher = async () => {
    await axios.post("http://localhost:5000/teachers", { name, subject });
    setName("");
    setSubject("");
    fetchTeachers();
  };

  useEffect(() => {
    fetchTeachers();
  }, []);

  return (
    <div>
      <h2>Teachers</h2>

      <input
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        placeholder="Subject"
        value={subject}
        onChange={(e) => setSubject(e.target.value)}
      />

      <button onClick={addTeacher}>Add</button>

      <ul>
        {teachers.map((t) => (
          <li key={t._id}>
            {t.name} - {t.subject}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TeacherPage;

