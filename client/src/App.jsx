import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://localhost:8080/api/students")
      .then((res) => res.json())
      .then((data) => {
        setStudents(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  return (
    <div className="container">
      <h1 className="title">🎓 Student Directory</h1>

      {loading ? (
        <div className="loader-wrapper">
          <div className="spinner"></div>
          <p>Loading students...</p>
        </div>
      ) : (
        <div className="grid">
          {students.map((student) => (
            <div className="card" key={student.id}>
              <div className="avatar">
                {student.firstName.charAt(0)}
              </div>

              <h2>
                {student.firstName} {student.lastName}
              </h2>

              <p className="email">{student.email}</p>

              <div className="info">
                <span>🌍 {student.nationality}</span>
                <span>🎂 {student.age} yrs</span>
                <span>⚧ {student.gender}</span>
                <span>🏦 {student.bankBalance}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default App;
