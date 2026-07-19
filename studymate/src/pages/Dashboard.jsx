import Navbar from "../components/Navbar";
import { useState, useEffect } from "react";

function Dashboard() {
  const [subjects, setSubjects] = useState(() => {
    const savedSubjects = localStorage.getItem("subjects");
    return savedSubjects ? JSON.parse(savedSubjects) : [];
  });

  const [subjectName, setSubjectName] = useState("");
  const [difficulty, setDifficulty] = useState("Easy");
  const [hours, setHours] = useState("");
  const [examDate, setExamDate] = useState("");
  const [totalChapters, setTotalChapters] = useState("");
  const [completedChapters, setCompletedChapters] = useState("");
  const [editIndex, setEditIndex] = useState(null);

  useEffect(() => {
    localStorage.setItem(
      "subjects",
      JSON.stringify(subjects)
    );
  }, [subjects]);

  const addSubject = () => {
    if (
      !subjectName ||
      !hours ||
      !totalChapters ||
      !completedChapters
    ) {
      alert("Please fill all fields");
      return;
    }

    const progress =
      Number(totalChapters) > 0
        ? Math.round(
            (Number(completedChapters) /
              Number(totalChapters)) *
              100
          )
        : 0;

    const newSubject = {
      name: subjectName,
      difficulty,
      hours,
      examDate,
      totalChapters,
      completedChapters,
      progress,
    };

    if (editIndex !== null) {
      const updatedSubjects = [...subjects];
      updatedSubjects[editIndex] = newSubject;
      setSubjects(updatedSubjects);
      setEditIndex(null);
    } else {
      setSubjects([...subjects, newSubject]);
    }

    setSubjectName("");
    setDifficulty("Easy");
    setHours("");
    setExamDate("");
    setTotalChapters("");
    setCompletedChapters("");
  };

  const editSubject = (subject, index) => {
    setSubjectName(subject.name);
    setDifficulty(subject.difficulty);
    setHours(subject.hours);
    setExamDate(subject.examDate);
    setTotalChapters(subject.totalChapters);
    setCompletedChapters(subject.completedChapters);
    setEditIndex(index);
  };

  const deleteSubject = (index) => {
    setSubjects(
      subjects.filter((_, i) => i !== index)
    );
  };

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

  return (
    <div className="app-layout">
      <Navbar />

      <div className="dashboard">

        <div className="hero-section">
          <h1 className="title">

            <span className="title-text">
              StudyMate
            </span>
          </h1>

          <p className="subtitle">
            Track • Plan • Achieve
          </p>
        </div>

        <div className="stats-container">

          <div className="stat-card">
            <h3>Subjects</h3>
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

        <div className="form-container">

          <input
            type="text"
            placeholder="Subject Name"
            value={subjectName}
            onChange={(e) =>
              setSubjectName(
                e.target.value
              )
            }
          />

          <select
            value={difficulty}
            onChange={(e) =>
              setDifficulty(
                e.target.value
              )
            }
          >
            <option>Easy</option>
            <option>Medium</option>
            <option>Hard</option>
          </select>

          <input
            type="number"
            placeholder="Study Hours"
            value={hours}
            onChange={(e) =>
              setHours(e.target.value)
            }
          />

          <input
            type="date"
            value={examDate}
            onChange={(e) =>
              setExamDate(
                e.target.value
              )
            }
          />

          <input
            type="number"
            placeholder="Total Chapters"
            value={totalChapters}
            onChange={(e) =>
              setTotalChapters(
                e.target.value
              )
            }
          />

          <input
            type="number"
            placeholder="Completed Chapters"
            value={completedChapters}
            onChange={(e) =>
              setCompletedChapters(
                e.target.value
              )
            }
          />

          <button onClick={addSubject}>
            {editIndex !== null
              ? "Update Subject"
              : "Add Subject"}
          </button>

        </div>

        <h2 className="subject-title">
          📖 Your Study Subjects
        </h2>

        <div className="cards">

          {subjects.map(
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

                <div className="card-buttons">

                  <button
                    className="edit-btn"
                    onClick={() =>
                      editSubject(
                        subject,
                        index
                      )
                    }
                  >
                    Edit
                  </button>

                  <button
                    className="delete-btn"
                    onClick={() =>
                      deleteSubject(
                        index
                      )
                    }
                  >
                    Delete
                  </button>

                </div>

              </div>
            )
          )}

        </div>

      </div>
    </div>
  );
}

export default Dashboard;