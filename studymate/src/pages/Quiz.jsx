import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Quiz() {

  const navigate = useNavigate();

  const [subject, setSubject] = useState("");
  const [topic, setTopic] = useState("");
  const [difficulty, setDifficulty] = useState("Easy");
  const [questionCount, setQuestionCount] = useState(5);


  const startQuiz = () => {

    if(subject === "" || topic === ""){
      alert("Please select subject and topic first");
      return;
    }


    navigate("/quiz-session", {
      state:{
        subject,
        topic,
        difficulty,
        questionCount
      }
    });

  };


  return (
  <div className="quiz-page">

    <div className="quiz-header">
      <h1>🤖 AI Quiz Session</h1>
      <p>
        Test your knowledge and improve your preparation 🚀
      </p>
    </div>

    <div className="quiz-container">

      <div className="quiz-card">

        <h2>⚙️ Quiz Setup</h2>

        <label>Select Subject</label>

        <select
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
        >
          <option value="">Choose Subject</option>
          <option value="Java">Java</option>
          <option value="Python">Python</option>
          <option value="DBMS">DBMS</option>
          <option value="Computer Network">Computer Network</option>
          <option value="Web Development">Web Development</option>
        </select>

        <label>Select Topic</label>

        <select
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
        >
          <option value="">Choose Topic</option>
          <option value="Basics">Basics</option>
          <option value="OOP Concepts">OOP Concepts</option>
          <option value="Important Questions">Important Questions</option>
          <option value="Advanced Concepts">Advanced Concepts</option>
        </select>

        <label>Difficulty Level</label>

        <select
          value={difficulty}
          onChange={(e) => setDifficulty(e.target.value)}
        >
          <option>Easy</option>
          <option>Medium</option>
          <option>Hard</option>
        </select>

        <label>Number of Questions</label>

        <input
          type="number"
          min="1"
          max="20"
          value={questionCount}
          onChange={(e) => setQuestionCount(e.target.value)}
        />

        <button onClick={startQuiz}>
          🚀 Start Quiz
        </button>

      </div>

      <div className="quiz-stats">

        <h2>📊 Quiz Stats</h2>

        <div className="stat-box">
          <h3>0</h3>
          <p>Total Attempts</p>
        </div>

        <div className="stat-box">
          <h3>0%</h3>
          <p>Average Score</p>
        </div>

        <div className="stat-box">
          <h3>0</h3>
          <p>Best Score</p>
        </div>

      </div>

    </div>

  </div>
);
}


export default Quiz;