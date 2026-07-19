import Navbar from "../components/Navbar";
import { useState, useEffect } from "react";

function Subjects() {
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
          📚 Subjects
        </h1>

        <p className="subtitle">
          View all your study subjects
        </p>

        <div className="stats-container">
          <div className="stat-card">
            <h3>Total Subjects</h3>
            <p>{subjects.length}</p>
          </div>
        </div>

        <div className="cards">
          {subjects.length === 0 ? (
            <div className="card">
              <h3>No Subjects Found</h3>
              <p>
                Add subjects from Dashboard
                to see them here.
              </p>
            </div>
          ) : (
            subjects.map((subject, index) => (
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
                  Study Hours:
                  {" "}
                  {subject.hours}
                </p>

                <p>
                  Exam Date:
                  {" "}
                  {subject.examDate}
                </p>

                <p>
                  Chapters:
                  {" "}
                  {subject.completedChapters}
                  /
                  {subject.totalChapters}
                </p>

                <p>
                  Progress:
                  {" "}
                  {subject.progress}%
                </p>

                <div
                  style={{
                    width: "100%",
                    height: "10px",
                    background:
                      "rgba(255,255,255,0.3)",
                    borderRadius: "10px",
                    marginTop: "10px",
                  }}
                >
                  <div
                    style={{
                      width: `${subject.progress}%`,
                      height: "100%",
                      background: "#22c55e",
                      borderRadius: "10px",
                    }}
                  />
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default Subjects;