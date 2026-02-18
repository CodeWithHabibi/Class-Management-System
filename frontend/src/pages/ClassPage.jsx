import { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

function ClassPage() {
  const [teachers, setTeachers] = useState([]);
  const [classes, setClasses] = useState([]);
  const [className, setClassName] = useState("");
  const [section, setSection] = useState("");

  // Fetch Classes
  const fetchClasses = async () => {
    try {
      const res = await axios.get("http://localhost:5000/classes");
      setClasses(res.data);
    } catch (error) {
      console.error("Error fetching classes:", error);
    }
  };

  // Fetch Teachers
  const fetchTeachers = async () => {
    try {
      const res = await axios.get("http://localhost:5000/teachers");
      setTeachers(res.data);
    } catch (error) {
      console.error("Error fetching teachers:", error);
    }
  };

  // Assign Teacher
  const assignTeacher = async (classId, teacherId) => {
    try {
      await axios.put(`http://localhost:5000/classes/${classId}`, {
        teacherId,
      });
      fetchClasses();
    } catch (error) {
      console.error("Error assigning teacher:", error);
    }
  };

  // Add Class
  const addClass = async () => {
    if (!className || !section) {
      alert("Please fill all fields");
      return;
    }

    try {
      await axios.post("http://localhost:5000/classes", {
        className,
        section,
      });
      setClassName("");
      setSection("");
      fetchClasses();
    } catch (error) {
      console.error("Error adding class:", error);
    }
  };

  useEffect(() => {
    fetchClasses();
    fetchTeachers();
  }, []);

  return (
    <div>
      <h2>Classes</h2>

      {/* Form */}
      <div className="form-group">
        <input
          placeholder="Class Name"
          value={className}
          onChange={(e) => setClassName(e.target.value)}
        />
        <input
          placeholder="Section"
          value={section}
          onChange={(e) => setSection(e.target.value)}
        />
        <button onClick={addClass}>Add Class</button>
      </div>

      {/* Table */}
      <table>
        <thead>
          <tr>
            <th>Class</th>
            <th>Section</th>
            <th>Teacher</th>
            <th>Students</th>
            <th>Assign Teacher</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {classes.map((c) => (
            <tr key={c._id}>
              <td>{c.className}</td>
              <td>{c.section}</td>
              <td>
                {c.teacherId ? c.teacherId.name : "Not Assigned"}
              </td>
              <td>{c.totalStudents}</td>

              {/* Assign Dropdown */}
              <td>
                <select
                  value={c.teacherId?._id || ""}
                  onChange={(e) =>
                    assignTeacher(c._id, e.target.value)
                  }
                >
                  <option value="">Select</option>
                  {teachers.map((t) => (
                    <option key={t._id} value={t._id}>
                      {t.name}
                    </option>
                  ))}
                </select>
              </td>

              <td>
                <Link to={`/students/${c._id}`}>
                  View Students
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ClassPage;
