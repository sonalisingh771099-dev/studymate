import Navbar from "../components/Navbar";
import { useEffect, useState } from "react";

function Analytics() {
  const [subjects, setSubjects] = useState([]);

  useEffect(() => {
    const savedSubjects =
      JSON.parse(
        localStorage.getItem("subjects")
      ) || [];

    setSubjects(savedSubjects);
  }, []);

  const totalSubjects = subjects.length;

  const totalHours = subjects.reduce(
    (sum, subject) =>
      sum + Number(subject.hours),
    0
  );

  const averageProgress =
    totalSubjects > 0
      ? Math.round(
          subjects.reduce(
            (sum, subject) =>
              sum + subject.progress,
            0
          ) / totalSubjects
        )
      : 0;

  const mostStudied =
    subjects.length > 0
      ? subjects.reduce((prev, current) =>
          Number(prev.hours) >
          Number(current.hours)
            ? prev
            : current
        )
      : null;

  return (
    <div className="app-layout">
      <Navbar />

      <div className="dashboard">
        <h1 className="title">
           Analytics
        </h1>

        <p className="subtitle">
          Track your study performance
        </p>

        <div className="stats-container">

          <div className="stat-card">
            <h3>Total Subjects</h3>
            <p>{totalSubjects}</p>
          </div>

          <div className="stat-card">
            <h3>Study Hours</h3>
            <p>{totalHours}</p>
          </div>

          <div className="stat-card">
            <h3>Progress</h3>
            <p>{averageProgress}%</p>
          </div>

        </div>

        <div className="cards">

          <div className="card">
            <h3>🏆 Most Studied Subject</h3>

            <p>
              {mostStudied
                ? mostStudied.name
                : "No Data"}
            </p>
          </div>

          <div className="card">
            <h3>📚 Subjects Added</h3>

            <p>{totalSubjects}</p>
          </div>

          <div className="card">
            <h3>⏳ Total Hours</h3>

            <p>{totalHours}</p>
          </div>

          <div className="card">
            <h3>🎯 Completion Rate</h3>

            <p>{averageProgress}%</p>
          </div>

        </div>
      </div>
    </div>
  );
}

export default Analytics;