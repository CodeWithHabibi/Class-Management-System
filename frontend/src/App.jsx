import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import TeacherPage from "./pages/TeacherPage";
import ClassPage from "./pages/ClassPage";
import StudentPage from "./pages/StudentPage";

function App() {
 return (
  <Router>
    <div className="container">
     <h1>📘 Class Management System</h1>


      <nav>
        <Link to="/">Classes</Link>
        <Link to="/teachers">Teachers</Link>
      </nav>

      <div className="card">
        <Routes>
          <Route path="/" element={<ClassPage />} />
          <Route path="/teachers" element={<TeacherPage />} />
          <Route path="/students/:classId" element={<StudentPage />} />
        </Routes>
      </div>
    </div>
  </Router>
);

}

export default App;

