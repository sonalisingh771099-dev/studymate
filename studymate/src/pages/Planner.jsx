import Navbar from "../components/Navbar";
import { useState, useEffect } from "react";

function Planner() {
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem("plannerTasks");
    return savedTasks ? JSON.parse(savedTasks) : [];
  });

  const [subject, setSubject] = useState("");
  const [taskName, setTaskName] = useState("");
  const [date, setDate] = useState("");

  useEffect(() => {
    localStorage.setItem(
      "plannerTasks",
      JSON.stringify(tasks)
    );
  }, [tasks]);

  const addTask = () => {
    if (!subject || !taskName || !date) {
      alert("Please fill all fields");
      return;
    }

    const newTask = {
      subject,
      taskName,
      date,
      completed: false,
    };

    setTasks([...tasks, newTask]);

    setSubject("");
    setTaskName("");
    setDate("");
  };

  const toggleTask = (index) => {
    const updatedTasks = [...tasks];

    updatedTasks[index].completed =
      !updatedTasks[index].completed;

    setTasks(updatedTasks);
  };

  const deleteTask = (index) => {
    setTasks(
      tasks.filter((_, i) => i !== index)
    );
  };

  return (
    <div className="app-layout">
      <Navbar />

      <div className="dashboard">
        <h1 className="title">
          📅 Planner
        </h1>

        <p className="subtitle">
          Plan your daily and weekly study schedule
        </p>

        <div className="form-container">
          <input
            type="text"
            placeholder="Subject"
            value={subject}
            onChange={(e) =>
              setSubject(e.target.value)
            }
          />

          <input
            type="text"
            placeholder="Task Name"
            value={taskName}
            onChange={(e) =>
              setTaskName(e.target.value)
            }
          />

          <input
            type="date"
            value={date}
            onChange={(e) =>
              setDate(e.target.value)
            }
          />

          <button onClick={addTask}>
            Add Task
          </button>
        </div>

        <h2 className="subject-title">
          📝 Study Tasks
        </h2>

        <div className="cards">
          {tasks.map((task, index) => (
            <div
              className="card"
              key={index}
            >
              <h3>{task.subject}</h3>

              <p>
                Task: {task.taskName}
              </p>

              <p>
                Date: {task.date}
              </p>

              <p>
                Status:{" "}
                {task.completed
                  ? "✅ Completed"
                  : "⏳ Pending"}
              </p>

              <div className="card-buttons">
                <button
                  className="edit-btn"
                  onClick={() =>
                    toggleTask(index)
                  }
                >
                  {task.completed
                    ? "Undo"
                    : "Done"}
                </button>

                <button
                  className="delete-btn"
                  onClick={() =>
                    deleteTask(index)
                  }
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Planner;