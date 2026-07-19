import Navbar from "../components/Navbar";
import { useState, useEffect } from "react";

function History() {
  const [subjects, setSubjects] = useState([]);

  useEffect(() => {
    const savedSubjects =
      JSON.parse(
        localStorage.getItem("subjects")
      ) || [];

    setSubjects(savedSubjects);
  }, []);

  return (
    <div className="app-layout">
      <Navbar />

      <div className="dashboard">
        <h1 className="title">
          📜 Study History
        </h1>

        <p className="subtitle">
          View your past study records
        </p>

        <h2 className="subject-title">
          📚 Subject History
        </h2>

        <div className="cards">
          {subjects.length === 0 ? (
            <p>No history found.</p>
          ) : (
            subjects.map(
              (subject, index) => (
                <div
                  className="card"
                  key={index}
                >
                  <h3>{subject.name}</h3>

                  <p>
                    Difficulty:
                    {" "}
                    {subject.difficulty}
                  </p>

                  <p>
                    Hours:
                    {" "}
                    {subject.hours}
                  </p>

                  <p>
                    Exam:
                    {" "}
                    {subject.examDate}
                  </p>

                  <p>
                    Progress:
                    {" "}
                    {subject.progress}%
                  </p>
                </div>
              )
            )
          )}
        </div>
      </div>
    </div>
  );
}

export default History;